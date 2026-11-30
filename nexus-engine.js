/*!
 * NexusCharts Engine — motore grafico di NexusCharts
 * Scritto da zero per NexusCharts. Stessa interfaccia usata dall'app (createChart, addSeries, timeScale, priceScale…),
 * così il resto dell'app non cambia.
 */
(function(){
'use strict';
/* ---------- costanti pubbliche ---------- */
const LineStyle={Solid:0,Dotted:1,Dashed:2,LargeDashed:3,SparseDotted:4};
const LineType={Simple:0,WithSteps:1,Curved:2};
const CrosshairMode={Normal:0,Magnet:1,Hidden:2,MagnetOHLC:3};
const PriceScaleMode={Normal:0,Logarithmic:1,Percentage:2,IndexedTo100:3};
const ColorType={Solid:'solid',VerticalGradient:'gradient'};
const TickMarkType={Year:0,Month:1,DayOfMonth:2,Time:3,TimeWithSeconds:4};
const LastPriceAnimationMode={Disabled:0,Continuous:1,OnDataUpdate:2};
const PriceLineSource={LastBar:0,LastVisible:1};
const MismatchDirection={NearestLeft:-1,None:0,NearestRight:1};
const DEF={
  CandlestickSeries:{type:'Candlestick'},BarSeries:{type:'Bar'},LineSeries:{type:'Line'},
  AreaSeries:{type:'Area'},HistogramSeries:{type:'Histogram'},BaselineSeries:{type:'Baseline'}
};

/* ---------- utilità ---------- */
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v)&&typeof v!=='function';
function merge(dst,src){if(!isObj(src))return dst;for(const k in src){const v=src[k];if(isObj(v)&&!(v instanceof Map)){if(!isObj(dst[k]))dst[k]={};merge(dst[k],v)}else dst[k]=v}return dst}
const clone=o=>merge({},o);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const now=()=>performance.now();
function dashOf(style,w){w=Math.max(1,w||1);switch(style){case 1:return[w,w];case 2:return[2*w,2*w];case 3:return[6*w,6*w];case 4:return[w,4*w];default:return[]}}
function parseColor(c){
  if(!c)return[0,0,0,1];c=String(c).trim();
  let m=/^#([0-9a-f]{3,8})$/i.exec(c);
  if(m){let h=m[1];if(h.length<6)h=h.split('').map(x=>x+x).join('');const n=parseInt(h.slice(0,6),16);return[(n>>16)&255,(n>>8)&255,n&255,h.length>=8?parseInt(h.slice(6,8),16)/255:1]}
  m=/^rgba?\(([^)]+)\)$/i.exec(c);if(m){const p=m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);return[p[0]||0,p[1]||0,p[2]||0,p[3]==null?1:p[3]]}
  return[0,0,0,1];
}
function contrast(bg){const[r,g,b]=parseColor(bg);return (0.299*r+0.587*g+0.114*b)>160?'#000000':'#ffffff'}
const tnum=t=>{if(typeof t==='number')return t;if(typeof t==='string')return Math.floor(Date.parse(t+(t.length<=10?'T00:00:00Z':''))/1000);if(t&&t.year)return Math.floor(Date.UTC(t.year,t.month-1,t.day)/1000);return NaN};
function lowerBound(a,v){let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;if(a[m]<v)lo=m+1;else hi=m}return lo}

/* ---------- formattazione ---------- */
function makeFormatter(pf){
  pf=pf||{type:'price',precision:2,minMove:0.01};
  if(pf.type==='custom'&&typeof pf.formatter==='function')return p=>pf.formatter(p);
  if(pf.type==='percent'){const d=pf.precision!=null?pf.precision:2;return p=>p.toFixed(d)+'%'}
  if(pf.type==='volume')return p=>{const a=Math.abs(p);return a>=1e9?(p/1e9).toFixed(2)+'B':a>=1e6?(p/1e6).toFixed(2)+'M':a>=1e3?(p/1e3).toFixed(2)+'K':p.toFixed(0)};
  const d=pf.precision!=null?pf.precision:2;return p=>p.toFixed(d);
}
const pad2=n=>String(n).padStart(2,'0');
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function defTick(t,type){const d=new Date(t*1000);switch(type){case 0:return String(d.getUTCFullYear());case 1:return MON[d.getUTCMonth()];case 2:return String(d.getUTCDate());case 4:return pad2(d.getUTCHours())+':'+pad2(d.getUTCMinutes())+':'+pad2(d.getUTCSeconds());default:return pad2(d.getUTCHours())+':'+pad2(d.getUTCMinutes())}}
function defTime(t,o){const d=new Date(t*1000);let s=d.getUTCDate()+' '+MON[d.getUTCMonth()]+" '"+String(d.getUTCFullYear()).slice(2);if(o.timeVisible)s+='   '+pad2(d.getUTCHours())+':'+pad2(d.getUTCMinutes())+(o.secondsVisible?':'+pad2(d.getUTCSeconds()):'');return s}

/* ---------- opzioni predefinite ---------- */
const CHART_DEF={
  width:0,height:0,autoSize:false,
  layout:{background:{type:'solid',color:'#FFFFFF'},textColor:'#191919',fontSize:12,fontFamily:"-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif",attributionLogo:false,
    panes:{enableResize:true,separatorColor:'#E0E3EB',separatorHoverColor:'rgba(178, 181, 189, 0.2)'}},
  grid:{vertLines:{color:'#D6DCDE',style:0,visible:true},horzLines:{color:'#D6DCDE',style:0,visible:true}},
  crosshair:{mode:1,vertLine:{color:'#9598A1',width:1,style:3,visible:true,labelVisible:true,labelBackgroundColor:'#131722'},
    horzLine:{color:'#9598A1',width:1,style:3,visible:true,labelVisible:true,labelBackgroundColor:'#131722'}},
  rightPriceScale:{visible:true,borderVisible:true,borderColor:'#2B2B43',autoScale:true,mode:0,invertScale:false,alignLabels:true,scaleMargins:{top:0.2,bottom:0.1},entireTextOnly:false,ticksVisible:false,minimumWidth:0},
  leftPriceScale:{visible:false},
  timeScale:{rightOffset:0,barSpacing:6,minBarSpacing:0.5,maxBarSpacing:0,fixLeftEdge:false,fixRightEdge:false,lockVisibleTimeRangeOnResize:false,rightBarStaysOnScroll:false,
    borderVisible:true,borderColor:'#2B2B43',visible:true,timeVisible:false,secondsVisible:true,shiftVisibleRangeOnNewBar:true,allowShiftVisibleRangeOnWhitespaceReplacement:false,
    ticksVisible:false,tickMarkFormatter:null,minimumHeight:0,uniformDistribution:false},
  localization:{locale:'en-US',priceFormatter:null,timeFormatter:null,dateFormat:"dd MMM 'yy"},
  handleScroll:{mouseWheel:true,pressedMouseMove:true,horzTouchDrag:true,vertTouchDrag:true},
  handleScale:{axisPressedMouseMove:{time:true,price:true},axisDoubleClickReset:{time:true,price:true},mouseWheel:true,pinch:true},
  kineticScroll:{touch:true,mouse:false},
  trackingMode:{exitMode:1}
};
const SERIES_DEF={
  common:{title:'',visible:true,lastValueVisible:true,priceLineVisible:true,priceLineSource:0,priceLineWidth:1,priceLineColor:'',priceLineStyle:2,
    baseLineVisible:true,baseLineColor:'#B2B5BE',baseLineWidth:1,baseLineStyle:0,priceFormat:{type:'price',precision:2,minMove:0.01},priceScaleId:'right',autoscaleInfoProvider:null},
  Candlestick:{upColor:'#26a69a',downColor:'#ef5350',wickVisible:true,borderVisible:true,borderColor:'#378658',borderUpColor:'#26a69a',borderDownColor:'#ef5350',wickColor:'#737375',wickUpColor:'#26a69a',wickDownColor:'#ef5350'},
  Bar:{upColor:'#26a69a',downColor:'#ef5350',openVisible:true,thinBars:true},
  Line:{color:'#2196f3',lineStyle:0,lineWidth:3,lineType:0,lineVisible:true,pointMarkersVisible:false,pointMarkersRadius:undefined,crosshairMarkerVisible:true,crosshairMarkerRadius:4},
  Area:{topColor:'rgba( 46, 220, 135, 0.4)',bottomColor:'rgba( 40, 221, 100, 0)',invertFilledArea:false,lineColor:'#33D778',lineStyle:0,lineWidth:3,lineType:0,lineVisible:true,pointMarkersVisible:false,crosshairMarkerVisible:true},
  Histogram:{color:'#26a69a',base:0},
  Baseline:{baseValue:{type:'price',price:0},topFillColor1:'rgba(38, 166, 154, 0.28)',topFillColor2:'rgba(38, 166, 154, 0.05)',topLineColor:'rgba(38, 166, 154, 1)',
    bottomFillColor1:'rgba(239, 83, 80, 0.05)',bottomFillColor2:'rgba(239, 83, 80, 0.28)',bottomLineColor:'rgba(239, 83, 80, 1)',lineWidth:3,lineStyle:0,lineType:0,lineVisible:true,pointMarkersVisible:false}
};
const isBarType=t=>t==='Candlestick'||t==='Bar';

/* =====================================================================
   SERIE
   ===================================================================== */
class Series{
  constructor(chart,type,opts,pane){
    this._c=chart;this._type=type;this._pane=pane;
    this._o=merge(merge(clone(SERIES_DEF.common),SERIES_DEF[type]||{}),opts||{});
    this._fmt=makeFormatter(this._o.priceFormat);
    this._data=[];this._t=[];this._idx=null;this._lines=[];this._base=null;
  }
  seriesType(){return this._type}
  options(){return clone(this._o)}
  applyOptions(o){merge(this._o,o||{});if(o&&o.priceFormat)this._fmt=makeFormatter(this._o.priceFormat);if(o&&'autoscaleInfoProvider' in o)this._o.autoscaleInfoProvider=o.autoscaleInfoProvider;this._c._dirty(true)}
  _norm(it){const o=Object.assign({},it);o.time=tnum(it.time);return o}
  _has(it){return isBarType(this._type)?(it.close!=null&&isFinite(it.close)):(it.value!=null&&isFinite(it.value))}
  setData(arr){
    const out=[];(arr||[]).forEach(it=>{const n=this._norm(it);if(isFinite(n.time))out.push(n)});
    out.sort((a,b)=>a.time-b.time);
    const ded=[];for(const x of out){if(ded.length&&ded[ded.length-1].time===x.time)ded[ded.length-1]=x;else ded.push(x)}
    this._data=ded;this._t=ded.map(x=>x.time);this._c._rebuildTimes();
  }
  update(it){
    const n=this._norm(it);if(!isFinite(n.time))return;
    const L=this._data.length;
    if(L&&this._t[L-1]===n.time){this._data[L-1]=n;this._c._dataChanged(this,false);return}
    if(!L||n.time>this._t[L-1]){this._data.push(n);this._t.push(n.time);this._c._appendTime(n.time,this);return}
    const i=lowerBound(this._t,n.time);if(this._t[i]===n.time){this._data[i]=n;this._c._dataChanged(this,false)}
    else{this._data.splice(i,0,n);this._t.splice(i,0,n.time);this._c._rebuildTimes()}
  }
  data(){return this._data.slice()}
  dataByIndex(i){const L=this._c._times;if(i<0||i>=L.length)return null;return this._at(i)||null}
  _at(gi){const m=this._idx;return m?m[gi]:undefined}
  _mapIdx(times){const m=new Array(times.length);let j=0;for(let i=0;i<this._data.length;i++){const t=this._t[i];while(j<times.length&&times[j]<t)j++;if(times[j]===t)m[j]=this._data[i]}this._idx=m}
  _val(it){return it==null?null:(isBarType(this._type)?it.close:it.value)}
  _lastIdx(){for(let i=this._idx?this._idx.length-1:-1;i>=0;i--){const d=this._idx[i];if(d&&this._has(d))return i}return -1}
  createPriceLine(o){const l=new PriceLine(this,o);this._lines.push(l);this._c._dirty();return l}
  removePriceLine(l){const i=this._lines.indexOf(l);if(i>=0)this._lines.splice(i,1);this._c._dirty()}
  priceLines(){return this._lines.slice()}
  priceToCoordinate(p){const ps=this._pane._ps;if(!ps.ok())return null;const y=ps.p2y(this._toScale(p));return isFinite(y)?y:null}
  coordinateToPrice(y){const ps=this._pane._ps;if(!ps.ok())return null;return this._fromScale(ps.y2p(y))}
  _toScale(p){const m=this._pane._ps._mode();if(m===2){const b=this._base;return b?(p/b-1)*100:p}if(m===3){const b=this._base;return b?p/b*100:p}if(m===1)return p>0?Math.log10(p):NaN;return p}
  _fromScale(v){const m=this._pane._ps._mode();if(m===2){const b=this._base;return b?(v/100+1)*b:v}if(m===3){const b=this._base;return b?v/100*b:v}if(m===1)return Math.pow(10,v);return v}
  getPane(){return this._pane._api}
  priceScale(){return this._pane._ps._api}
  moveToPane(i){this._c._moveSeries(this,i)}
  barsInLogicalRange(r){if(!r)return null;const a=Math.max(0,Math.ceil(r.from)),b=Math.min(this._c._times.length-1,Math.floor(r.to));let n=0;for(let i=a;i<=b;i++)if(this._at(i))n++;return{barsBefore:a,barsAfter:this._c._times.length-1-b,from:this._c._times[a],to:this._c._times[b],count:n}}
}
class PriceLine{
  constructor(s,o){this._s=s;this._o=Object.assign({price:0,color:'',lineWidth:1,lineStyle:2,lineVisible:true,axisLabelVisible:true,title:'',axisLabelColor:'',axisLabelTextColor:''},o||{})}
  applyOptions(o){Object.assign(this._o,o||{});this._s._c._dirty()}
  options(){return Object.assign({},this._o)}
}

/* =====================================================================
   SCALA DEI PREZZI (una per riquadro)
   ===================================================================== */
class PriceScale{
  constructor(pane){this._p=pane;this._o=null;this.min=0;this.max=1;this.h=1;this._man=null;
    const me=this;this._api={applyOptions:o=>me.applyOptions(o),options:()=>clone(me.opts()),width:()=>me._p._c._axisW,setVisibleRange:r=>{me.opts().autoScale=false;me._man={min:r.from,max:r.to};me._p._c._dirty()},getVisibleRange:()=>({from:me.min,to:me.max}),setAutoScale:v=>me.applyOptions({autoScale:!!v})}}
  opts(){if(!this._o)this._o=clone(this._p._c._o.rightPriceScale);return this._o}
  applyOptions(o){const O=this.opts();merge(O,o||{});if(o&&o.autoScale===true)this._man=null;if(this._p._i===0)merge(this._p._c._o.rightPriceScale,o||{});this._p._c._dirty(true)}
  _mode(){return this.opts().mode||0}
  ok(){return this.h>0&&this.max>this.min}
  p2y(v){return (this.max-v)/(this.max-this.min)*this.h}
  y2p(y){return this.max-y/this.h*(this.max-this.min)}
  autoscale(from,to){
    const O=this.opts();if(!O.autoScale&&this._man){this.min=this._man.min;this.max=this._man.max;return}
    let lo=Infinity,hi=-Infinity;const a=Math.max(0,Math.floor(from)),b=Math.ceil(to);
    for(const s of this._p._series){
      if(!s._o.visible)continue;
      /* base per percentuale / indicizzato: primo valore visibile */
      if(this._mode()>=2){s._base=null;const n=s._idx?s._idx.length:0;for(let i=Math.max(0,a);i<n&&i<=b;i++){const d=s._idx[i];if(d&&s._has(d)){s._base=s._val(d);break}}}
      const ap=s._o.autoscaleInfoProvider;
      let r=null;
      const base=()=>{let l=Infinity,h=-Infinity;const n=s._idx?s._idx.length:0;const z=Math.min(n-1,b);
        for(let i=a;i<=z;i++){const d=s._idx[i];if(!d||!s._has(d))continue;
          if(isBarType(s._type)){const L=s._toScale(d.low),H=s._toScale(d.high);if(L<l)l=L;if(H>h)h=H}
          else{const v=s._toScale(d.value);if(v<l)l=v;if(v>h)h=v;if(s._type==='Histogram'){const bv=s._toScale(s._o.base||0);if(bv<l)l=bv;if(bv>h)h=bv}}}
        if(s._type==='Baseline'&&s._o.baseValue&&isFinite(s._o.baseValue.price)&&isFinite(l)){const bv=s._toScale(s._o.baseValue.price);if(bv<l)l=bv;if(bv>h)h=bv}
        return isFinite(l)?{priceRange:{minValue:l,maxValue:h}}:null};
      if(typeof ap==='function'){try{r=ap(base)}catch(e){r=base()}}else r=base();
      if(r&&r.priceRange){if(r.priceRange.minValue<lo)lo=r.priceRange.minValue;if(r.priceRange.maxValue>hi)hi=r.priceRange.maxValue}
      if(this._p._i>0)s._lines.forEach(l=>{const v=s._toScale(l._o.price);if(isFinite(v)){if(v<lo)lo=v;if(v>hi)hi=v}});
    }
    if(!isFinite(lo)){if(!(this.max>this.min)){this.min=0;this.max=1}return}
    if(hi===lo){const d=Math.abs(hi)*0.005||0.5;lo-=d;hi+=d}
    const m=O.scaleMargins||{top:.2,bottom:.1},mt=this._p._i>0?0.1:clamp(m.top,0,.45),mb=this._p._i>0?0.1:clamp(m.bottom,0,.45);
    const span=hi-lo,k=1-mt-mb;this.min=lo-span*mb/k;this.max=hi+span*mt/k;
  }
  formatter(){
    const c=this._p._c;if(this._mode()===2)return v=>(v>=0?'':'')+v.toFixed(2)+'%';if(this._mode()===3)return v=>v.toFixed(2);
    if(c._o.localization&&typeof c._o.localization.priceFormatter==='function'&&this._p._i===0)return c._o.localization.priceFormatter;
    const s=this._p._series.find(x=>x._o.visible)||this._p._series[0];return s?s._fmt:makeFormatter();
  }
  minMove(){if(this._mode()>=2)return 0.01;const s=this._p._series.find(x=>x._o.visible)||this._p._series[0];const pf=s&&s._o.priceFormat;return (pf&&pf.minMove)||0.01}
  ticks(fontSize){
    if(!this.ok())return[];
    const span=this.max-this.min,minPx=fontSize*2.6,mm=this.minMove();
    const raw=span*minPx/this.h;const p10=Math.pow(10,Math.floor(Math.log10(raw)));let step=p10*10;
    for(const k of [1,2,2.5,4,5,10]){if(p10*k>=raw){step=p10*k;break}}
    if(mm>0&&step<mm)step=mm;
    const out=[];const st=Math.ceil(this.min/step-1e-9)*step;for(let v=st;v<=this.max+1e-12&&out.length<300;v+=step){out.push(Math.round(v/step)*step)}
    return out;
  }
}

/* =====================================================================
   RIQUADRO
   ===================================================================== */
class Pane{
  constructor(chart,i){this._c=chart;this._i=i;this._series=[];this._ps=new PriceScale(this);this.top=0;this.h=0;this._sf=i===0?2:1;
    this._el=document.createElement('div');this._el.style.cssText='position:absolute;left:0;pointer-events:none';chart._root.appendChild(this._el);
    const me=this;this._api={getHeight:()=>me.h,setHeight:h=>{me._c._setPaneH(me,h)},getSeries:()=>me._series.map(s=>s._api),getHTMLElement:()=>me._el,paneIndex:()=>me._c._panes.indexOf(me),
      moveTo:i=>me._c._movePane(me,i),getStretchFactor:()=>me._sf,setStretchFactor:f=>{me._sf=f;me._c._dirty(true)},priceScale:()=>me._ps._api}}
}

/* =====================================================================
   GRAFICO
   ===================================================================== */
class Chart{
  constructor(el,opts){
    this._el=el;this._o=merge(clone(CHART_DEF),opts||{});this._normHandle();
    this._root=document.createElement('div');this._root.style.cssText='position:relative;width:100%;height:100%;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:none';
    this._cv=document.createElement('canvas');this._cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;display:block';
    this._root.appendChild(this._cv);el.appendChild(this._root);this._ctx=this._cv.getContext('2d',{alpha:false});
    this._panes=[];this._all=[];this._times=[];
    this._bs=this._o.timeScale.barSpacing;this._ro=this._o.timeScale.rightOffset;
    this._W=0;this._H=0;this._axisW=56;this._timeH=28;this._xh=null;this._subs={xh:[],click:[],dbl:[],vlr:[],vtr:[],size:[]};
    this._pending=false;this._lastVR='';this._started=false;
    this._mkPane(0);
    this._tsApi=this._mkTimeScaleApi();
    this._resize();
    if(this._o.autoSize&&window.ResizeObserver){this._ro_=new ResizeObserver(()=>this._resize());this._ro_.observe(el)}
    else if(this._o.width&&this._o.height){this._fixedW=this._o.width;this._fixedH=this._o.height;this._resize()}
    this._bindInput();
    this._dirty(true);
  }
  _normHandle(){const o=this._o;
    if(typeof o.handleScroll==='boolean'){const v=o.handleScroll;o.handleScroll={mouseWheel:v,pressedMouseMove:v,horzTouchDrag:v,vertTouchDrag:v}}
    if(typeof o.handleScale==='boolean'){const v=o.handleScale;o.handleScale={axisPressedMouseMove:{time:v,price:v},axisDoubleClickReset:{time:v,price:v},mouseWheel:v,pinch:v}}
    else if(o.handleScale){const a=o.handleScale.axisPressedMouseMove;if(typeof a==='boolean')o.handleScale.axisPressedMouseMove={time:a,price:a};const d=o.handleScale.axisDoubleClickReset;if(typeof d==='boolean')o.handleScale.axisDoubleClickReset={time:d,price:d}}}
  /* ---------- API pubblica ---------- */
  applyOptions(o){
    if(!o)return;
    if('handleScroll' in o)this._o.handleScroll=o.handleScroll;if('handleScale' in o)this._o.handleScale=o.handleScale;
    const rest=Object.assign({},o);delete rest.handleScroll;delete rest.handleScale;
    if(rest.timeScale&&'barSpacing' in rest.timeScale)this._bs=rest.timeScale.barSpacing;
    if(rest.timeScale&&'rightOffset' in rest.timeScale&&!this._times.length)this._ro=rest.timeScale.rightOffset;
    merge(this._o,rest);this._normHandle();
    if(rest.rightPriceScale)this._panes.forEach(p=>{if(p._o)merge(p._ps.opts(),rest.rightPriceScale)});
    if(rest.width&&rest.height){this._fixedW=rest.width;this._fixedH=rest.height;this._resize()}
    this._dirty(true);
  }
  options(){return clone(this._o)}
  addSeries(def,opts,paneIndex){
    const type=(def&&def.type)||'Line';const pi=paneIndex|0;
    while(this._panes.length<=pi)this._mkPane(this._panes.length);
    const p=this._panes[pi];const s=new Series(this,type,opts,p);p._series.push(s);this._all.push(s);
    s._api=this._seriesApi(s);s._mapIdx(this._times);this._dirty(true);return s._api;
  }
  addCandlestickSeries(o){return this.addSeries(DEF.CandlestickSeries,o)}
  addBarSeries(o){return this.addSeries(DEF.BarSeries,o)}
  addLineSeries(o){return this.addSeries(DEF.LineSeries,o)}
  addAreaSeries(o){return this.addSeries(DEF.AreaSeries,o)}
  addHistogramSeries(o){return this.addSeries(DEF.HistogramSeries,o)}
  addBaselineSeries(o){return this.addSeries(DEF.BaselineSeries,o)}
  removeSeries(api){const s=this._all.find(x=>x._api===api);if(!s)return;this._all.splice(this._all.indexOf(s),1);const p=s._pane;p._series.splice(p._series.indexOf(s),1);this._rebuildTimes()}
  panes(){return this._panes.map(p=>p._api)}
  removePane(i){if(i<=0||i>=this._panes.length)return;const p=this._panes[i];p._series.slice().forEach(s=>this.removeSeries(s._api));p._el.remove();this._panes.splice(i,1);this._panes.forEach((q,k)=>q._i=k);this._dirty(true)}
  addPane(){return this._mkPane(this._panes.length)._api}
  swapPanes(a,b){const P=this._panes;if(!P[a]||!P[b])return;[P[a],P[b]]=[P[b],P[a]];P.forEach((q,k)=>q._i=k);this._dirty(true)}
  timeScale(){return this._tsApi}
  priceScale(id,pi){const p=this._panes[pi|0]||this._panes[0];return p._ps._api}
  subscribeCrosshairMove(f){this._subs.xh.push(f)}unsubscribeCrosshairMove(f){this._unsub('xh',f)}
  subscribeClick(f){this._subs.click.push(f)}unsubscribeClick(f){this._unsub('click',f)}
  subscribeDblClick(f){this._subs.dbl.push(f)}unsubscribeDblClick(f){this._unsub('dbl',f)}
  _unsub(k,f){const a=this._subs[k],i=a.indexOf(f);if(i>=0)a.splice(i,1)}
  clearCrosshairPosition(){this._xh=null;this._dirty();this._emitXh(null)}
  setCrosshairPosition(price,time,sApi){const s=this._all.find(x=>x._api===sApi)||this._all[0];const i=lowerBound(this._times,tnum(time));const x=this._l2x(i);const y=s?s._pane.top+s._pane._ps.p2y(s._toScale(price)):0;this._xh={x,y,i,pane:s?s._pane:this._panes[0],fixed:true};this._dirty();this._emitXh(null)}
  resize(w,h){this._fixedW=w;this._fixedH=h;this._resize()}
  remove(){try{this._ro_&&this._ro_.disconnect()}catch(e){}this._root.remove();this._dead=true}
  chartElement(){return this._root}
  paneSize(i){const p=this._panes[i|0]||this._panes[0];return{width:this._plotW(),height:p.h}}
  takeScreenshot(){this._render();const c=document.createElement('canvas');c.width=this._cv.width;c.height=this._cv.height;c.getContext('2d').drawImage(this._cv,0,0);return c}
  autoSizeActive(){return !!this._ro_}
  horzBehaviour(){return null}

  /* ---------- interni: riquadri ---------- */
  _mkPane(i){const p=new Pane(this,i);this._panes.splice(i,0,p);this._panes.forEach((q,k)=>q._i=k);return p}
  _setPaneH(p,h){const tot=this._panes.reduce((a,q)=>a+q._sf,0),avail=this._H-this._timeH-(this._panes.length-1);if(avail<=0)return;const others=tot-p._sf;const f=clamp(h/avail,0.05,0.95);if(others>0)p._sf=f*others/(1-f);this._dirty(true)}
  _movePane(p,i){const P=this._panes;P.splice(P.indexOf(p),1);P.splice(clamp(i,0,P.length),0,p);P.forEach((q,k)=>q._i=k);this._dirty(true)}
  _moveSeries(s,i){while(this._panes.length<=i)this._mkPane(this._panes.length);const p=s._pane;p._series.splice(p._series.indexOf(s),1);s._pane=this._panes[i];s._pane._series.push(s);this._dirty(true)}
  _seriesApi(s){const a={};['setData','update','data','dataByIndex','applyOptions','options','priceToCoordinate','coordinateToPrice','createPriceLine','removePriceLine','priceLines','getPane','priceScale','seriesType','moveToPane','barsInLogicalRange'].forEach(k=>a[k]=(...x)=>s[k](...x));
    a.setMarkers=()=>{};a.markers=()=>[];a.attachPrimitive=()=>{};a.detachPrimitive=()=>{};a.subscribeDataChanged=()=>{};a.unsubscribeDataChanged=()=>{};return a}

  /* ---------- interni: tempo ---------- */
  _rebuildTimes(){
    const prevN=this._times.length;const set=new Set();this._all.forEach(s=>s._t.forEach(t=>set.add(t)));
    this._times=Array.from(set).sort((a,b)=>a-b);this._all.forEach(s=>s._mapIdx(this._times));
    if(!prevN&&this._times.length)this._ro=this._o.timeScale.rightOffset;
    this._clampView();this._dirty(true);
  }
  _appendTime(t,s){
    const T=this._times;
    if(!T.length||t>T[T.length-1]){
      const wasVisible=this._l2x(T.length-1)<=this._plotW()+0.5;T.push(t);
      this._all.forEach(x=>{if(x._idx)x._idx.length=T.length});
      if(!(this._o.timeScale.shiftVisibleRangeOnNewBar&&wasVisible))this._ro+=1;
    }
    const i=lowerBound(T,t);this._all.forEach(x=>{if(!x._idx)return;if(x===s)x._idx[i]=s._data[s._data.length-1];});
    this._dirty(true);
  }
  _dataChanged(s){const T=this._times,L=s._data.length;if(L){const i=lowerBound(T,s._t[L-1]);if(s._idx)s._idx[i]=s._data[L-1]}this._dirty(true)}
  _plotW(){return Math.max(0,this._W-this._axisW)}
  _last(){return this._times.length-1}
  _right(){return this._last()+this._ro}
  _l2x(l){return this._plotW()-(this._right()-l)*this._bs-this._bs/2-1}
  _x2l(x){return this._right()-(this._plotW()-1-this._bs/2-x)/this._bs}
  _maxBs(){const m=this._o.timeScale.maxBarSpacing;return m>0?m:Math.max(10,this._plotW()*0.5)}
  _clampView(){
    const ts=this._o.timeScale;this._bs=clamp(this._bs,ts.minBarSpacing||0.5,this._maxBs());
    const n=this._times.length,W=this._plotW();if(!n||!W)return;
    const vis=W/this._bs;const maxRo=Math.max(0,vis-2),minRo=-(n-1)+Math.min(2,n)-vis+0;
    if(ts.fixRightEdge)this._ro=Math.min(this._ro,0);
    this._ro=clamp(this._ro,Math.min(minRo,maxRo),maxRo);
  }
  _visRange(){if(!this._times.length)return null;const to=this._right(),from=to-this._plotW()/this._bs+1;return{from,to}}
  _mkTimeScaleApi(){
    const c=this;return{
      width:()=>c._plotW(),height:()=>c._timeH,
      options:()=>Object.assign(clone(c._o.timeScale),{barSpacing:c._bs,rightOffset:c._ro}),
      applyOptions:o=>{c.applyOptions({timeScale:o})},
      coordinateToLogical:x=>c._times.length||1?c._x2l(x):null,
      logicalToCoordinate:l=>l==null||!isFinite(l)?null:c._l2x(l),
      timeToCoordinate:t=>{const T=c._times;const v=tnum(t);const i=lowerBound(T,v);if(i>=T.length||T[i]!==v)return null;return c._l2x(i)},
      coordinateToTime:x=>{const i=Math.round(c._x2l(x));const T=c._times;return i>=0&&i<T.length?T[i]:null},
      timeToIndex:(t,near)=>{const T=c._times,v=tnum(t);let i=lowerBound(T,v);if(T[i]===v)return i;return near?Math.min(i,T.length-1):null},
      getVisibleLogicalRange:()=>c._visRange(),
      setVisibleLogicalRange:r=>{if(!r||!(r.to>r.from-1))return;c._stopKin();const W=c._plotW();c._bs=W/(r.to-r.from+1);c._ro=r.to-c._last();c._clampView();c._dirty(true)},
      getVisibleRange:()=>{const r=c._visRange();if(!r)return null;const T=c._times;const a=clamp(Math.ceil(r.from),0,T.length-1),b=clamp(Math.floor(r.to),0,T.length-1);return{from:T[a],to:T[b]}},
      setVisibleRange:r=>{const T=c._times;const a=lowerBound(T,tnum(r.from)),b=lowerBound(T,tnum(r.to));c._tsApi.setVisibleLogicalRange({from:a,to:b})},
      subscribeVisibleLogicalRangeChange:f=>c._subs.vlr.push(f),unsubscribeVisibleLogicalRangeChange:f=>c._unsub('vlr',f),
      subscribeVisibleTimeRangeChange:f=>c._subs.vtr.push(f),unsubscribeVisibleTimeRangeChange:f=>c._unsub('vtr',f),
      subscribeSizeChange:f=>c._subs.size.push(f),unsubscribeSizeChange:f=>c._unsub('size',f),
      scrollToRealTime:()=>{c._stopKin();c._ro=c._o.timeScale.rightOffset;c._clampView();c._dirty(true)},
      scrollToPosition:(pos,anim)=>{c._stopKin();c._ro=pos;c._clampView();c._dirty(true)},
      scrollPosition:()=>c._ro,
      fitContent:()=>{const n=c._times.length;if(!n)return;c._stopKin();c._ro=c._o.timeScale.rightOffset;c._bs=c._plotW()/(n+c._ro);c._clampView();c._dirty(true)},
      resetTimeScale:()=>{c._bs=c._o.timeScale.barSpacing;c._ro=c._o.timeScale.rightOffset;c._clampView();c._dirty(true)}
    };
  }

  /* ---------- dimensioni ---------- */
  _resize(){
    if(this._dead)return;
    const r=this._el.getBoundingClientRect();const W=Math.round(this._fixedW||r.width),H=Math.round(this._fixedH||r.height);
    if(W===this._W&&H===this._H&&this._dpr===(window.devicePixelRatio||1))return;
    const oldW=this._plotW();
    this._W=W;this._H=H;this._dpr=window.devicePixelRatio||1;
    this._cv.width=Math.max(1,Math.round(W*this._dpr));this._cv.height=Math.max(1,Math.round(H*this._dpr));
    this._clampView();this._dirty(true);this._subs.size.forEach(f=>{try{f(this._plotW(),H)}catch(e){}});
    if(oldW!==this._plotW())this._render();
  }
  _layout(){
    const fs=this._o.layout.fontSize||12;this._timeH=this._o.timeScale.visible===false?0:Math.max(this._o.timeScale.minimumHeight||0,Math.round(fs+16));
    const n=this._panes.length,avail=Math.max(0,this._H-this._timeH-(n-1));const tot=this._panes.reduce((a,p)=>a+p._sf,0)||1;
    let y=0;this._panes.forEach((p,k)=>{const h=k===n-1?Math.max(0,avail-(y-k)):Math.round(avail*p._sf/tot*2)/2;p.top=y;p.h=h;p._ps.h=h;
      const key=y+'|'+h+'|'+this._plotW();if(p._lk!==key){p._lk=key;p._el.style.top=y+'px';p._el.style.height=h+'px';p._el.style.width=this._plotW()+'px'}y+=h+1});
  }

  /* ---------- disegno ---------- */
  _dirty(full){if(this._dead)return;if(this._pending)return;this._pending=true;requestAnimationFrame(()=>{this._pending=false;this._render()})}
  _render(){
    if(this._dead||!this._W||!this._H)return;
    const ctx=this._ctx,dpr=this._dpr,O=this._o,fs=O.layout.fontSize||12;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.font=fs+'px '+O.layout.fontFamily;
    /* larghezza della scala prezzi: dalla misura delle etichette */
    this._clampView();
    const vr=this._visRange();
    this._layout();
    if(vr)this._panes.forEach(p=>p._ps.autoscale(vr.from,vr.to));
    let need=O.rightPriceScale.minimumWidth||0;
    this._panes.forEach(p=>{const f=p._ps.formatter();const tk=p._ps.ticks(fs);tk.forEach(v=>{const w=ctx.measureText(f(v)).width;if(w>need)need=w});
      p._series.forEach(s=>{const li=s._lastIdx();if(li>=0&&s._o.lastValueVisible){const w=ctx.measureText(f(s._toScale(s._val(s._idx[li])))).width;if(w>need)need=w}})});
    const aw=O.rightPriceScale.visible===false?0:Math.ceil(need+21);
    if(Math.abs(aw-this._axisW)>0.5){const keepR=this._ro;this._axisW=aw;this._clampView();this._layout();if(vr)this._panes.forEach(p=>p._ps.autoscale(this._visRange().from,this._visRange().to))}
    const W=this._W,H=this._H,PW=this._plotW();
    /* sfondo */
    const bg=O.layout.background||{};
    if(bg.type==='gradient'){const gk=H+'|'+bg.topColor+'|'+bg.bottomColor;if(this._bgK!==gk){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,bg.topColor||'#fff');g.addColorStop(1,bg.bottomColor||'#fff');this._bgG=g;this._bgK=gk}ctx.fillStyle=this._bgG}else ctx.fillStyle=bg.color||'#fff';
    ctx.clearRect(0,0,W,H);ctx.fillRect(0,0,W,H);
    const timeTicks=this._timeTicks(fs);
    this._panes.forEach(p=>this._drawPane(ctx,p,timeTicks,PW,fs));
    /* separatori dei riquadri */
    ctx.fillStyle=(O.layout.panes&&O.layout.panes.separatorColor)||'#E0E3EB';
    this._panes.forEach((p,k)=>{if(k>0)ctx.fillRect(0,p.top-1,W,1)});
    this._drawTimeAxis(ctx,timeTicks,PW,fs);
    this._drawCrosshair(ctx,PW,fs);
    /* eventi della parte visibile */
    const r=this._visRange();const key=r?r.from.toFixed(4)+'|'+r.to.toFixed(4):'';
    if(key!==this._lastVR){this._lastVR=key;const rr=r?{from:r.from,to:r.to}:null;this._subs.vlr.forEach(f=>{try{f(rr)}catch(e){console.error(e)}});
      if(this._subs.vtr.length){const t=this._tsApi.getVisibleRange();this._subs.vtr.forEach(f=>{try{f(t)}catch(e){}})}}
  }
  _line(ctx,x0,y0,x1,y1,color,w,style){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dashOf(style,w));ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash([])}
  _drawPane(ctx,p,timeTicks,PW,fs){
    const O=this._o,ps=p._ps,top=p.top,h=p.h;if(h<=0)return;
    ctx.save();ctx.beginPath();ctx.rect(0,top,PW,h);ctx.clip();
    /* griglia */
    const g=O.grid,px=1/this._dpr;
    if(g.vertLines.visible!==false){ctx.fillStyle=g.vertLines.color;ctx.setLineDash([]);if(g.vertLines.style){timeTicks.forEach(t=>this._line(ctx,Math.round(t.x)+0.5*px,top,Math.round(t.x)+0.5*px,top+h,g.vertLines.color,1,g.vertLines.style))}else timeTicks.forEach(t=>ctx.fillRect(Math.round(t.x*this._dpr)/this._dpr,top,px,h))}
    const ticks=ps.ticks(fs);
    if(g.horzLines.visible!==false){ctx.fillStyle=g.horzLines.color;ticks.forEach(v=>{const y=top+ps.p2y(v);if(g.horzLines.style)this._line(ctx,0,y,PW,y,g.horzLines.color,1,g.horzLines.style);else ctx.fillRect(0,Math.round(y*this._dpr)/this._dpr,PW,px)})}
    /* serie */
    const vr=this._visRange();
    if(vr){const a=Math.max(0,Math.floor(vr.from)-1),b=Math.min(this._times.length-1,Math.ceil(vr.to)+1);
      ctx.translate(0,top);
      p._series.forEach(s=>{if(s._o.visible)this._drawSeries(ctx,s,a,b,PW,h)});
      if(ps._mode()>=2){const s0=p._series.find(q=>q._o.visible);if(s0&&s0._o.baseLineVisible!==false){const yb=ps.p2y(ps._mode()===3?100:0);if(isFinite(yb))this._line(ctx,0,Math.round(yb)+0.5,PW,Math.round(yb)+0.5,s0._o.baseLineColor||'#B2B5BE',s0._o.baseLineWidth||1,s0._o.baseLineStyle||0)}}
      /* linee di prezzo */
      p._series.forEach(s=>{if(!s._o.visible)return;
        if(s._o.priceLineVisible){const li=s._lastIdx();if(li>=0){const y=ps.p2y(s._toScale(s._val(s._idx[li])));this._line(ctx,0,Math.round(y)+0.5,PW,Math.round(y)+0.5,s._o.priceLineColor||this._sColor(s,s._idx[li]),s._o.priceLineWidth||1,s._o.priceLineStyle)}}
        s._lines.forEach(l=>{if(l._o.lineVisible===false)return;const y=ps.p2y(s._toScale(l._o.price));if(isFinite(y))this._line(ctx,0,Math.round(y)+0.5,PW,Math.round(y)+0.5,l._o.color||this._sColor(s),l._o.lineWidth||1,l._o.lineStyle)})});
      ctx.translate(0,-top);
    }
    ctx.restore();
    this._drawPriceAxis(ctx,p,ticks,PW,fs);
  }
  _sColor(s,d){if(d&&d.color)return d.color;const o=s._o;switch(s._type){case 'Candlestick':case 'Bar':return d&&d.close<d.open?o.downColor:o.upColor;case 'Area':return o.lineColor;case 'Baseline':return o.topLineColor;default:return o.color}}
  _drawSeries(ctx,s,a,b,PW,h){
    const ps=s._pane._ps,bs=this._bs,dpr=this._dpr,o=s._o,idx=s._idx;if(!idx)return;
    const Y=v=>ps.p2y(s._toScale(v));
    const snap=x=>Math.round(x*dpr)/dpr;
    if(s._type==='Candlestick'||s._type==='Bar'){
      let bw=Math.max(1,Math.floor(bs*0.8*dpr));if(bw>=3&&bw%2===0)bw-=1;const bwc=bw/dpr;
      const ww=Math.max(1,Math.floor(dpr))/dpr;
      const G=new Map();const grp=c=>{let g=G.get(c);if(!g){g=[];G.set(c,g)}return g};
      /* candele molto strette (meno di 2 pixel): una colonna per pixel, dal massimo al minimo, con il colore dell'ultima candela */
      if(s._type==='Candlestick'&&bs*dpr<2){let cx=null,hi=0,lo=0,col='';const flush=()=>{if(cx!=null)grp(col).push(cx/dpr,hi,1/dpr,Math.max(1/dpr,lo-hi))};
        for(let i=a;i<=b;i++){const d=idx[i];if(!d||!s._has(d))continue;const x=this._l2x(i);if(x<-bs||x>PW+bs)continue;const px=Math.round(x*dpr);
          const yh=Y(d.high),yl=Y(d.low);const c=d.color||(d.close>=d.open?o.upColor:o.downColor);
          if(px!==cx){flush();cx=px;hi=yh;lo=yl;col=c}else{if(yh<hi)hi=yh;if(yl>lo)lo=yl;col=c}}
        flush();G.forEach((r,k)=>{ctx.fillStyle=k;ctx.beginPath();for(let q=0;q<r.length;q+=4)ctx.rect(r[q],r[q+1],r[q+2],r[q+3]);ctx.fill()});return}
      const lw1=Math.max(1,Math.floor(dpr))/dpr;const hollowUp=o.upColor==='transparent'||/rgba\([^)]*,\s*0\)$/.test(String(o.upColor));
      const bgc=this._bgAt();
      for(let i=a;i<=b;i++){const d=idx[i];if(!d||!s._has(d))continue;const x=this._l2x(i);if(x<-bs||x>PW+bs)continue;
        const up=d.close>=d.open;const xc=snap(x);
        const yo=Y(d.open),yc=Y(d.close),yh=Y(d.high),yl=Y(d.low);
        if(s._type==='Bar'){const col=d.color||(up?o.upColor:o.downColor);const g=grp(col);const tw=o.thinBars?ww:Math.max(ww,Math.floor(bs*0.25*dpr)/dpr);
          g.push(xc-tw/2,Math.min(yh,yl),tw,Math.max(ww,Math.abs(yl-yh)));const ext=Math.max(tw,Math.floor(bs*0.4*dpr)/dpr);
          if(o.openVisible!==false)g.push(xc-tw/2-ext,snap(yo)-tw/2,ext,tw);g.push(xc+tw/2,snap(yc)-tw/2,ext,tw);continue}
        const body=d.color||(up?o.upColor:o.downColor);
        if(o.wickVisible!==false)grp(d.wickColor||(up?o.wickUpColor:o.wickDownColor)||o.wickColor).push(xc-ww/2,snap(yh),ww,Math.max(ww,snap(yl)-snap(yh)));
        const top=snap(Math.min(yo,yc)),bot=snap(Math.max(yo,yc));const bh=Math.max(1/dpr,bot-top);const bx=xc-bwc/2;
        if(o.borderVisible&&bwc>=2/dpr){const bc=d.borderColor||(up?o.borderUpColor:o.borderDownColor)||o.borderColor;grp(bc).push(bx,top,bwc,bh);
          if(bwc>2*lw1&&bh>2*lw1){if(hollowUp&&up)grp('\u0000'+bgc).push(bx+lw1,top+lw1,bwc-2*lw1,bh-2*lw1);else if(body!==bc)grp('\u0000'+body).push(bx+lw1,top+lw1,bwc-2*lw1,bh-2*lw1)}}
        else grp(body).push(bx,top,bwc,bh);
      }
      /* prima stoppini e bordi, poi i riempimenti interni (chiave con \u0000) */
      const keys=[...G.keys()].sort((x,y)=>(x[0]==='\u0000')-(y[0]==='\u0000'));
      keys.forEach(k=>{const r=G.get(k);ctx.fillStyle=k[0]==='\u0000'?k.slice(1):k;ctx.beginPath();for(let q=0;q<r.length;q+=4)ctx.rect(r[q],r[q+1],r[q+2],r[q+3]);ctx.fill()});
      return;
    }
    if(s._type==='Histogram'){
      let bw=Math.max(1,Math.floor(bs*0.8*dpr));if(bs*dpr>=4)bw=Math.max(1,Math.round(bs*dpr)-1);const bwc=bw/dpr;const yb=Y(o.base||0);
      for(let i=a;i<=b;i++){const d=idx[i];if(!d||!s._has(d))continue;const x=snap(this._l2x(i));const y=Y(d.value);ctx.fillStyle=d.color||o.color;
        const t=Math.min(y,yb),hh=Math.max(1/dpr,Math.abs(y-yb));ctx.fillRect(x-bwc/2,snap(t),bwc,hh)}
      return;
    }
    /* linee: Line, Area, Baseline */
    const pts=[];for(let i=a;i<=b;i++){const d=idx[i];if(!d)continue;if(!s._has(d)){pts.push(null);continue}pts.push({x:this._l2x(i),y:Y(d.value),c:d.color,d})}
    const step=o.lineType===1;
    const lw=o.lineWidth||1;
    const pathOf=(list)=>{ctx.beginPath();let started=false,px=0,py=0;for(const p of list){if(!p){started=false;continue}if(!started){ctx.moveTo(p.x,p.y);started=true}else{if(step)ctx.lineTo(p.x,py);ctx.lineTo(p.x,p.y)}px=p.x;py=p.y}};
    const runs=[];let cur=[];pts.forEach(p=>{if(!p){if(cur.length)runs.push(cur);cur=[]}else cur.push(p)});if(cur.length)runs.push(cur);
    if(s._type==='Area'){
      runs.forEach(r=>{if(r.length<1)return;const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,o.topColor);g.addColorStop(1,o.bottomColor);ctx.fillStyle=g;
        pathOf(r);ctx.lineTo(r[r.length-1].x,h);ctx.lineTo(r[0].x,h);ctx.closePath();ctx.fill()});
    }
    if(s._type==='Baseline'){
      const bp=o.baseValue&&o.baseValue.price!=null?o.baseValue.price:0;const yb=Y(bp);
      runs.forEach(r=>{if(!r.length)return;
        ctx.save();ctx.beginPath();ctx.rect(0,0,PW,yb);ctx.clip();let g=ctx.createLinearGradient(0,0,0,Math.max(1,yb));g.addColorStop(0,o.topFillColor1);g.addColorStop(1,o.topFillColor2);ctx.fillStyle=g;
        pathOf(r);ctx.lineTo(r[r.length-1].x,yb);ctx.lineTo(r[0].x,yb);ctx.closePath();ctx.fill();
        if(o.lineVisible!==false){ctx.strokeStyle=o.topLineColor;ctx.lineWidth=lw;ctx.setLineDash(dashOf(o.lineStyle,lw));pathOf(r);ctx.stroke();ctx.setLineDash([])}ctx.restore();
        ctx.save();ctx.beginPath();ctx.rect(0,yb,PW,h-yb);ctx.clip();g=ctx.createLinearGradient(0,yb,0,h);g.addColorStop(0,o.bottomFillColor1);g.addColorStop(1,o.bottomFillColor2);ctx.fillStyle=g;
        pathOf(r);ctx.lineTo(r[r.length-1].x,yb);ctx.lineTo(r[0].x,yb);ctx.closePath();ctx.fill();
        if(o.lineVisible!==false){ctx.strokeStyle=o.bottomLineColor;ctx.lineWidth=lw;ctx.setLineDash(dashOf(o.lineStyle,lw));pathOf(r);ctx.stroke();ctx.setLineDash([])}ctx.restore()});
      return;
    }
    const base=s._type==='Area'?o.lineColor:o.color;
    if(o.lineVisible!==false){
      ctx.lineWidth=lw;ctx.lineJoin=lw>1.5?'round':'miter';ctx.lineCap='butt';ctx.setLineDash(dashOf(o.lineStyle,lw));
      const colored=pts.some(p=>p&&p.c);
      if(!colored){ctx.strokeStyle=base;runs.forEach(r=>{pathOf(r);ctx.stroke()})}
      else{/* tratti dello stesso colore uniti in un solo percorso */
        let curC=null,open=false;const end=()=>{if(open){ctx.stroke();open=false}};
        for(let k=1;k<pts.length;k++){const p0=pts[k-1],p1=pts[k];if(!p0||!p1){end();continue}const c=p1.c||base;
          if(c!==curC||!open){end();curC=c;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(p0.x,p0.y);open=true}
          if(step)ctx.lineTo(p1.x,p0.y);ctx.lineTo(p1.x,p1.y)}
        end();
        runs.forEach(r=>{if(r.length===1){ctx.fillStyle=r[0].c||base;ctx.beginPath();ctx.arc(r[0].x,r[0].y,lw/2,0,7);ctx.fill()}})}
      ctx.setLineDash([]);
    }
    if(o.pointMarkersVisible){const R=o.pointMarkersRadius!=null?o.pointMarkersRadius:Math.max(1.5,lw*1.2);pts.forEach(p=>{if(!p)return;ctx.fillStyle=p.c||base;ctx.beginPath();ctx.arc(p.x,p.y,R,0,7);ctx.fill()})}
  }
  _bgAt(){const bg=this._o.layout.background||{};return bg.type==='gradient'?(bg.topColor||'#fff'):(bg.color||'#fff')}
  _label(ctx,x,y,w,h,bg,fg,txt,fs,align){ctx.fillStyle=bg;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,2);else ctx.rect(x,y,w,h);ctx.fill();ctx.fillStyle=fg;ctx.textBaseline='middle';ctx.textAlign=align||'left';ctx.fillText(txt,align==='center'?x+w/2:x+9,y+h/2+0.5);ctx.textAlign='left'}
  _drawPriceAxis(ctx,p,ticks,PW,fs){
    const O=this._o;if(O.rightPriceScale.visible===false)return;const ps=p._ps,top=p.top,h=p.h,W=this._W,aw=this._axisW;
    ctx.save();ctx.beginPath();ctx.rect(PW,top,aw,h);ctx.clip();
    if(O.rightPriceScale.borderVisible){ctx.fillStyle=O.rightPriceScale.borderColor;ctx.fillRect(PW,top,1/this._dpr,h)}
    const f=ps.formatter();ctx.fillStyle=O.layout.textColor;ctx.textBaseline='middle';ctx.textAlign='left';
    ticks.forEach(v=>{const y=top+ps.p2y(v);if(y<top+fs*0.6||y>top+h-fs*0.6)return;ctx.fillText(f(v),PW+9,y+0.5)});
    const lh=fs+8;
    /* etichette: ultimo valore e linee di prezzo, senza sovrapporsi */
    const L=[];
    p._series.forEach(s=>{if(!s._o.visible)return;
      if(s._o.lastValueVisible){const li=s._lastIdx();if(li>=0){const d=s._idx[li];const v=s._toScale(s._val(d));const y=top+ps.p2y(v);if(isFinite(y)){const bg=this._sColor(s,d);L.push({y,bg,fg:contrast(bg),tx:f(v)})}}}
      s._lines.forEach(l=>{if(!l._o.axisLabelVisible)return;const v=s._toScale(l._o.price);const y=top+ps.p2y(v);if(!isFinite(y))return;const bg=l._o.axisLabelColor||l._o.color||this._sColor(s);L.push({y,bg,fg:l._o.axisLabelTextColor||contrast(bg),tx:f(v)})})});
    L.sort((a,b)=>a.y-b.y);
    for(let k=1;k<L.length;k++){if(L[k].y-L[k-1].y<lh)L[k].y=L[k-1].y+lh}
    for(let k=L.length-1;k>=0;k--){const lim=(k===L.length-1?top+h-lh/2:L[k+1].y-lh);if(L[k].y>lim)L[k].y=lim}
    L.forEach(o=>{this._label(ctx,PW,o.y-lh/2,Math.min(aw,ctx.measureText(o.tx).width+18),lh,o.bg,o.fg,o.tx,fs)});
    ctx.restore();
  }
  _timeTicks(fs){
    const T=this._times,r=this._visRange();if(!r||!T.length)return[];
    const a=Math.max(0,Math.floor(r.from)),b=Math.min(T.length-1,Math.ceil(r.to));if(b<a)return[];
    const minGap=Math.max(fs*7.2,70);
    const span=T.length>1?T[Math.min(T.length-1,a+1)]-T[a]:60;
    const W8=this._weights();const cand=[];
    for(let i=a;i<=b;i++){const w=W8.w[i],type=W8.k[i];cand.push({i,t:T[i],w,type,x:this._l2x(i)})}
    const byW={};cand.forEach(c=>{(byW[c.w]=byW[c.w]||[]).push(c)});
    const ws=Object.keys(byW).map(Number).sort((x,y)=>y-x);const acc=[];
    for(const w of ws){for(const c of byW[w]){let ok=true;for(const o of acc){if(Math.abs(o.x-c.x)<minGap){ok=false;break}}if(ok)acc.push(c)}}
    acc.sort((x,y)=>x.i-y.i);
    const tf=this._o.timeScale.tickMarkFormatter;const loc=this._o.localization&&this._o.localization.locale;
    acc.forEach(c=>{let s=null;if(typeof tf==='function'){try{s=tf(c.t,c.type,loc)}catch(e){s=null}}c.txt=s==null?defTick(c.t,c.type):s});
    return acc.filter(c=>c.x>=0&&c.x<=this._plotW());
  }
  _weights(){
    const T=this._times;if(this._wc&&this._wc.n===T.length&&this._wc.last===T[T.length-1]&&this._wc.first===T[0])return this._wc;
    const n=T.length,w=new Uint8Array(n),k=new Uint8Array(n);const sv=this._o.timeScale.secondsVisible;
    let q=null;for(let i=0;i<n;i++){const d=new Date(T[i]*1000);
      if(!q){w[i]=10;k[i]=(d.getUTCHours()||d.getUTCMinutes())?3:2}
      else if(d.getUTCFullYear()!==q.getUTCFullYear()){w[i]=100;k[i]=0}
      else if(d.getUTCMonth()!==q.getUTCMonth()){w[i]=90;k[i]=1}
      else if(d.getUTCDate()!==q.getUTCDate()){w[i]=80;k[i]=2}
      else{const m=d.getUTCHours()*60+d.getUTCMinutes(),pm=q.getUTCHours()*60+q.getUTCMinutes();const cr=z=>Math.floor(m/z)!==Math.floor(pm/z);
        w[i]=cr(720)?70:cr(360)?68:cr(240)?66:cr(180)?65:cr(120)?64:cr(60)?60:cr(30)?50:cr(15)?48:cr(10)?46:cr(5)?44:42;k[i]=(d.getUTCSeconds()&&sv)?4:3}
      q=d}
    this._wc={n,last:T[n-1],first:T[0],w,k};return this._wc;
  }
  _drawTimeAxis(ctx,ticks,PW,fs){
    const O=this._o;if(!this._timeH)return;const y0=this._H-this._timeH;
    if(O.timeScale.borderVisible){ctx.fillStyle=O.timeScale.borderColor;ctx.fillRect(0,y0,PW+(O.rightPriceScale.borderVisible?1:0),1/this._dpr)}
    ctx.save();ctx.beginPath();ctx.rect(0,y0,PW,this._timeH);ctx.clip();
    ctx.fillStyle=O.layout.textColor;ctx.textBaseline='middle';ctx.textAlign='center';
    const mw=ticks.reduce((m,t)=>Math.max(m,t.w),0),allEq=ticks.every(t=>t.w===mw);ticks.forEach(t=>{ctx.font=(!allEq&&t.w===mw?'600 ':'')+fs+'px '+O.layout.fontFamily;ctx.fillText(t.txt,t.x,y0+this._timeH/2+0.5)});
    ctx.font=fs+'px '+O.layout.fontFamily;ctx.textAlign='left';ctx.restore();
  }
  _timeText(t){const L=this._o.localization;if(L&&typeof L.timeFormatter==='function'){try{return L.timeFormatter(t)}catch(e){}}return defTime(t,this._o.timeScale)}
  _drawCrosshair(ctx,PW,fs){
    const X=this._xh,O=this._o.crosshair;if(!X||O.mode===2)return;const T=this._times;
    const v=O.vertLine,hz=O.horzLine;const x=X.x,y=X.y;
    if(v.visible!==false&&x>=0&&x<=PW)this._line(ctx,Math.round(x)+0.5,0,Math.round(x)+0.5,this._H-this._timeH,v.color,v.width||1,v.style);
    const p=X.pane;
    if(hz.visible!==false&&p&&y>=p.top&&y<=p.top+p.h)this._line(ctx,0,Math.round(y)+0.5,PW,Math.round(y)+0.5,hz.color,hz.width||1,hz.style);
    const lh=fs+8;
    if(hz.labelVisible!==false&&p&&y>=p.top&&y<=p.top+p.h&&p._ps.ok()){const f=p._ps.formatter();const txt=f(p._ps.y2p(y-p.top));const bg=hz.labelBackgroundColor;this._label(ctx,PW,clamp(y-lh/2,p.top,p.top+p.h-lh),this._axisW,lh,bg,contrast(bg),txt,fs)}
    if(v.labelVisible!==false&&X.i!=null&&X.i>=0&&X.i<T.length&&this._timeH){const txt=this._timeText(T[X.i]);ctx.font=fs+'px '+this._o.layout.fontFamily;const w=ctx.measureText(txt).width+18;
      const lx=clamp(x-w/2,0,PW-w);const bg=v.labelBackgroundColor;this._label(ctx,lx,this._H-this._timeH,w,this._timeH,bg,contrast(bg),txt,fs,'center')}
  }

  /* ---------- mirino ed eventi ---------- */
  _paneAt(y){for(const p of this._panes)if(y>=p.top&&y<p.top+p.h)return p;return null}
  _param(x,y,ev){
    if(x==null)return{time:undefined,logical:undefined,point:undefined,seriesData:new Map(),hoveredSeries:undefined,paneIndex:undefined,sourceEvent:ev};
    const l=Math.round(this._x2l(x));const T=this._times;const p=this._paneAt(y);
    const sd=new Map();if(l>=0&&l<T.length)this._all.forEach(s=>{const d=s._at(l);if(d)sd.set(s._api,Object.assign({},d))});
    return{time:l>=0&&l<T.length?T[l]:undefined,logical:l,point:{x,y:p?y-p.top:y},seriesData:sd,hoveredSeries:undefined,paneIndex:p?p._i:undefined,sourceEvent:ev};
  }
  _setXh(x,y,ev){
    const O=this._o.crosshair;const l=Math.round(this._x2l(x));const T=this._times;
    let xs=x;if(T.length&&l>=0&&l<T.length)xs=this._l2x(l);
    let ys=y;const p=this._paneAt(y);
    if((O.mode===1||O.mode===3)&&p&&T.length&&l>=0&&l<T.length){const s=p._series.find(q=>q._o.visible&&q._at(l));if(s){const d=s._at(l);ys=p.top+p._ps.p2y(s._toScale(s._val(d)))}}
    this._xh={x:xs,y:ys,rx:x,ry:y,i:l,pane:p};this._dirty();this._emitXh(this._param(x,y,ev));
  }
  _emitXh(param){const pr=param||this._param(null,null,null);this._subs.xh.forEach(f=>{try{f(pr)}catch(e){console.error(e)}})}
  _emitClick(x,y,ev,k){const pr=this._param(x,y,ev);(k==='dbl'?this._subs.dbl:this._subs.click).forEach(f=>{try{f(pr)}catch(e){console.error(e)}})}

  /* ---------- tocchi, mouse, rotella ---------- */
  _stopKin(){if(this._kin){cancelAnimationFrame(this._kin);this._kin=0}}
  _region(x,y){const PW=this._plotW();if(y>=this._H-this._timeH)return x<PW?'time':'corner';if(x>=PW)return 'price';for(let k=1;k<this._panes.length;k++){const t=this._panes[k].top;if(Math.abs(y-(t-1))<=4&&this._o.layout.panes&&this._o.layout.panes.enableResize!==false)return 'sep:'+k}return 'pane'}
  _pt(e){const r=this._root.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
  _bindInput(){
    const el=this._root,P=new Map();let G=null;let lastTap=0,lastTapReg='';
    const HS=()=>this._o.handleScroll||{},HC=()=>this._o.handleScale||{};
    const down=e=>{
      if(e.pointerType==='mouse'&&e.button!==0)return;
      /* un dito nuovo che inizia un gesto: si dimenticano dita rimaste appese (iPhone le perde girando lo schermo) */
      if(e.isPrimary&&P.size){P.clear();G=null;clearTimeout(this._lp)}
      const q=this._pt(e);P.set(e.pointerId,{x:q.x,y:q.y,sx:q.x,sy:q.y,type:e.pointerType});
      try{el.setPointerCapture(e.pointerId)}catch(_){}
      this._stopKin();
      if(P.size===2&&HC().pinch!==false){const [a,b]=[...P.values()];G={k:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y)||1,bs0:this._bs,mx:(a.x+b.x)/2,l0:this._x2l((a.x+b.x)/2)};clearTimeout(this._lp);return}
      if(P.size>1)return;
      const reg=this._region(q.x,q.y);
      G={k:'pend',reg,x0:q.x,y0:q.y,t0:now(),bs0:this._bs,ro0:this._ro,touch:e.pointerType!=='mouse',hist:[{t:now(),x:q.x}],moved:false};
      if(reg==='price'){const p=this._paneAt(q.y)||this._panes[0];G.pane=p;G.min0=p._ps.min;G.max0=p._ps.max}
      if(reg.startsWith('sep:')){const k=+reg.slice(4);G.k='sep';G.pa=this._panes[k-1];G.pb=this._panes[k];G.ha=G.pa.h;G.hb=G.pb.h;G.sfa=G.pa._sf;G.sfb=G.pb._sf}
      /* mirino già acceso (dopo una pressione lunga): il dito che scorre sposta il mirino, non il grafico; un tocco lo spegne */
      if(reg==='pane'&&G.touch&&this._xh&&this._xh.fixed){G.k='xhpend';G.cx0=this._xh.rx!=null?this._xh.rx:this._xh.x;G.cy0=this._xh.ry!=null?this._xh.ry:this._xh.y;return}
      if(reg==='pane'&&G.touch){this._lp=setTimeout(()=>{if(G&&G.k==='pend'&&!G.moved){G.k='xh';this._setXh(q.x,q.y,e)}},240)}
      if(reg==='pane'&&!G.touch){const p=this._paneAt(q.y);if(p&&!p._ps.opts().autoScale){G.pane=p;G.min0=p._ps.min;G.max0=p._ps.max}}
    };
    const move=e=>{
      const q=this._pt(e);const st=P.get(e.pointerId);
      if(!st){if(e.pointerType==='mouse'&&!G){const reg=this._region(q.x,q.y);if(reg==='pane')this._setXh(q.x,q.y,e);else if(this._xh&&!this._xh.fixed){this._xh=null;this._dirty();this._emitXh(null)}el.style.cursor=reg==='price'?'ns-resize':reg==='time'?'ew-resize':reg.startsWith('sep')?'row-resize':'crosshair'}return}
      st.x=q.x;st.y=q.y;
      if(!G)return;
      if(G.k==='pinch'){if(P.size<2)return;const [a,b]=[...P.values()];const d=Math.hypot(a.x-b.x,a.y-b.y)||1;const mx=(a.x+b.x)/2;
        this._bs=G.bs0*Math.pow(d/G.d0,0.7);this._bs=clamp(this._bs,this._o.timeScale.minBarSpacing||0.5,this._maxBs());
        /* il punto tra le dita resta fermo */
        this._ro=G.l0-this._last()+(this._plotW()-1-this._bs/2-mx)/this._bs;this._clampView();this._dirty(true);return}
      const dx=q.x-G.x0,dy=q.y-G.y0;
      if(G.k==='pend'){if(Math.hypot(dx,dy)>(G.touch?6:3)){G.moved=true;clearTimeout(this._lp);
          if(G.reg==='pane')G.k='scroll';else if(G.reg==='price')G.k='pscale';else if(G.reg==='time')G.k='tscale';else G.k='none';
          if(G.k==='scroll'&&G.touch&&this._xh&&!this._xh.fixed){this._xh=null;this._emitXh(null)}}
        else return}
      if(G.k==='xhpend'||G.k==='xhmove'){if(G.k==='xhpend'){if(Math.hypot(dx,dy)<=6)return;G.k='xhmove'}
        const PW=this._plotW(),H=this._H-this._timeH;const nx=clamp(G.cx0+dx,0,PW-1),ny=clamp(G.cy0+dy,0,H-1);this._setXh(nx,ny,e);this._xh.fixed=true;return}
      if(G.k==='xh'){this._setXh(q.x,q.y,e);return}
      if(G.k==='scroll'){
        const hs=HS();const horz=G.touch?hs.horzTouchDrag!==false:hs.pressedMouseMove!==false;const vert=G.touch?hs.vertTouchDrag!==false:hs.pressedMouseMove!==false;
        if(horz){this._ro=G.ro0-dx/this._bs;this._clampView()}
        G.hist.push({t:now(),x:q.x});if(G.hist.length>6)G.hist.shift();
        const p=G.pane||this._paneAt(G.y0);
        if(vert&&p&&!p._ps.opts().autoScale&&p._ps._man){if(G.min0==null){G.pane=p;G.min0=p._ps._man.min;G.max0=p._ps._man.max}const k=(G.max0-G.min0)/p.h*dy;p._ps._man={min:G.min0+k,max:G.max0+k}}
        if(!G.touch&&this._xh)this._setXh(q.x,q.y,e);
        this._dirty(true);return}
      if(G.k==='pscale'){const hc=HC();if(hc.axisPressedMouseMove&&hc.axisPressedMouseMove.price===false)return;const p=G.pane;const ps=p._ps;
        const f=Math.exp(dy*0.004);const mid=(G.max0+G.min0)/2,half=(G.max0-G.min0)/2*f;ps.opts().autoScale=false;ps._man={min:mid-half,max:mid+half};this._dirty(true);return}
      if(G.k==='tscale'){const hc=HC();if(hc.axisPressedMouseMove&&hc.axisPressedMouseMove.time===false)return;
        const r0=G.ro0,l=this._last()+r0;this._bs=clamp(G.bs0*Math.exp(dx*0.006),this._o.timeScale.minBarSpacing||0.5,this._maxBs());this._ro=r0;this._clampView();this._dirty(true);return}
      if(G.k==='sep'){const tot=G.ha+G.hb;const ha=clamp(G.ha+dy,30,tot-30);const sum=G.sfa+G.sfb;G.pa._sf=sum*ha/tot;G.pb._sf=sum-G.pa._sf;this._dirty(true);return}
    };
    const up=e=>{
      const st=P.get(e.pointerId);P.delete(e.pointerId);try{el.releasePointerCapture(e.pointerId)}catch(_){}
      if(!G){return}
      if(G.k==='pinch'){if(P.size===0)G=null;else G={k:'none'};return}
      clearTimeout(this._lp);
      const q=this._pt(e);
      if(G.k==='pend'){
        const t=now();const reg=G.reg;
        const dbl=(t-lastTap<320&&lastTapReg===reg);lastTap=t;lastTapReg=reg;
        if(reg==='price'){if(dbl){const hc=HC();if(!(hc.axisDoubleClickReset&&hc.axisDoubleClickReset.price===false)){const p=G.pane;p._ps.applyOptions({autoScale:true})}}}
        else if(reg==='time'){if(dbl){const hc=HC();if(!(hc.axisDoubleClickReset&&hc.axisDoubleClickReset.time===false)){this._bs=this._o.timeScale.barSpacing;this._ro=this._o.timeScale.rightOffset;this._clampView();this._dirty(true)}}}
        else if(reg==='pane'){if(G.touch&&this._xh){this._xh=null;this._dirty();this._emitXh(null)}this._emitClick(q.x,q.y,e);if(dbl)this._emitClick(q.x,q.y,e,'dbl')}
      }
      else if(G.k==='scroll'&&G.touch&&this._o.kineticScroll.touch!==false){
        const h=G.hist;if(h.length>=2){const a=h[0],b=h[h.length-1];const dt=b.t-a.t;let v=dt>0?(b.x-a.x)/dt:0;/* px/ms */
          if(now()-b.t<80&&Math.abs(v)>0.2){let last=now();const fr=()=>{const tt=now(),d=tt-last;last=tt;v*=Math.pow(0.996,d);if(Math.abs(v)<0.02){this._kin=0;return}
            this._ro-=v*d/this._bs;const r0=this._ro;this._clampView();this._dirty(true);if(this._ro!==r0){this._kin=0;return}this._kin=requestAnimationFrame(fr)};this._kin=requestAnimationFrame(fr)}}
      }
      if(G.k==='xh'&&G.touch){if(this._xh)this._xh.fixed=true}
      if(G.k==='xhpend'){if(this._xh){this._xh=null;this._dirty();this._emitXh(null)}this._emitClick(q.x,q.y,e)}
      G=null;
    };
    el.addEventListener('pointerdown',down);
    el.addEventListener('pointermove',move);
    el.addEventListener('pointerup',up);
    el.addEventListener('pointercancel',e=>{P.delete(e.pointerId);clearTimeout(this._lp);G=null});
    el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!P.size&&this._xh&&!this._xh.fixed){this._xh=null;this._dirty();this._emitXh(null)}});
    el.addEventListener('wheel',e=>{
      const hs=HS(),hc=HC();const q=this._pt(e);let used=false;this._stopKin();
      if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(hs.mouseWheel!==false){this._ro+=e.deltaX/this._bs;this._clampView();used=true}}
      else if(hc.mouseWheel!==false){const l=this._x2l(q.x);const f=Math.exp(-e.deltaY*0.002*(e.deltaMode===1?20:1));this._bs=clamp(this._bs*f,this._o.timeScale.minBarSpacing||0.5,this._maxBs());
        this._ro=l-this._last()+(this._plotW()-1-this._bs/2-q.x)/this._bs;this._clampView();used=true}
      if(used){e.preventDefault();this._dirty(true)}
    },{passive:false});
    el.addEventListener('contextmenu',e=>e.preventDefault());
    const reset=()=>{P.clear();G=null;clearTimeout(this._lp);this._stopKin()};
    window.addEventListener('orientationchange',reset);window.addEventListener('nxrot',reset);document.addEventListener('visibilitychange',reset);window.addEventListener('blur',reset);
  }
}

/* ---------- esportazione ---------- */
const NX={
  createChart:(el,o)=>{if(typeof el==='string')el=document.getElementById(el);return new Chart(el,o)},
  createChartEx:(el,b,o)=>NX.createChart(el,o),
  version:()=>'nexus-engine 1.0.2',
  isBusinessDay:t=>!!(t&&typeof t==='object'&&'year' in t),isUTCTimestamp:t=>typeof t==='number',
  LineStyle,LineType,CrosshairMode,PriceScaleMode,ColorType,TickMarkType,LastPriceAnimationMode,PriceLineSource,MismatchDirection,
  CandlestickSeries:DEF.CandlestickSeries,BarSeries:DEF.BarSeries,LineSeries:DEF.LineSeries,AreaSeries:DEF.AreaSeries,HistogramSeries:DEF.HistogramSeries,BaselineSeries:DEF.BaselineSeries,
  createSeriesMarkers:()=>({setMarkers:()=>{},markers:()=>[],detach:()=>{}}),
  createTextWatermark:()=>({applyOptions:()=>{},detach:()=>{}}),createImageWatermark:()=>({applyOptions:()=>{},detach:()=>{}})
};
window.NexusEngine=NX;
})();
