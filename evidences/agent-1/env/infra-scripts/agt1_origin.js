// AGT1 dual-origin echo server (LB/failover/caching/compression tests)
// Start one instance per origin: node agt1_origin.js 8070 A
// Provides: / (X-Origin header), /health, /static/file.txt (cacheable), /big (compressible), POST slash.
var http = require('http');
var port = parseInt(process.argv[2], 10) || 8070;
var oid = process.argv[3] || 'A';
var fs = require('fs');
function logReq(req) {
  var line = new Date().toISOString() + ' ORIGIN-' + oid + ' ' + req.method + ' ' + req.url;
  fs.appendFileSync('/home/saugat/agt1-infra/origin-' + oid + '.log', line + '\n');
}
var server = http.createServer(function (req, res) {
  logReq(req);
  var u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin': oid });
    res.end('OK ' + oid);
    return;
  }
  if (u.pathname.startsWith('/static/')) {
    var body = 'static-content-' + oid + ' ' + u.pathname;
    res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin': oid, 'Cache-Control': 'public, max-age=3600' });
    res.end(body);
    return;
  }
  if (u.pathname === '/big') {
    var big = (oid + '-big-content-').repeat(20000); // ~300KB compressible
    res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin': oid });
    res.end(big);
    return;
  }
  if (u.pathname === '/slow') {
    setTimeout(function () {
      res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin': oid });
      res.end('slow-ok ' + oid);
    }, 15000);
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin': oid });
  res.end('origin-' + oid + ' ' + req.method + ' ' + req.url);
});
server.listen(port, '0.0.0.0', function () { console.log('AGT1 origin ' + oid + ' on ' + port); });
