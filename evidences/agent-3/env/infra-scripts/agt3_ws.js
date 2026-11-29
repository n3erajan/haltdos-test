// AGT3 WebSocket echo server (WAF-105 infra) — uses 'ws' package
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8095 });
wss.on('connection', (ws) => {
  ws.send('AGT3-WS-READY');
  ws.on('message', (data) => {
    const msg = data.toString();
    if (msg.length > 65536) {
      ws.send('AGT3-WS-OVERSIZE');
      ws.close();
      return;
    }
    ws.send('echo:' + msg);
  });
});
console.log('AGT3 WS listening on 8095');
