# v1.93.3 — Lighter on data, just as live

### Improved
- Candles are refreshed through the live price connection that is already open, with far fewer requests.
- If the connection drops or does not answer, the app goes back to the usual way by itself.
