// AGT2 origin: logs client-facing source info received from the WAF.
// usage: node agt2_origin.js PORT TAG
var http = require('http');
var fs = require('fs');
var port = parseInt(process.argv[2], 10) || 8085;
var tag = process.argv[3] || 'MAIN';
function rec(line) {
  fs.appendFileSync('/home/saugat/agt2-infra/origin-' + tag + '.log', line + '\n');
}
var server = http.createServer(function (req, res) {
  var remote = req.socket.remoteAddress;
  var ip = { xff: req.headers['x-forwarded-for'] || '-', xri: req.headers['x-real-ip'] || '-', cf: req.headers['cf-connecting-ip'] || '-' };
  rec(new Date().toISOString() + ' TAG=' + tag + ' remote=' + remote + ' XFF=' + ip.xff + ' XRI=' + ip.xri + ' CF=' + ip.cf + ' ' + req.method + ' ' + req.url);
  res.writeHead(200, { 'Content-Type': 'text/plain', 'X-Origin-Tag': tag });
  res.end('origin-' + tag + ' ' + req.method + ' ' + req.url + ' remote=' + remote + ' xff=' + ip.xff);
});
server.listen(port, '0.0.0.0', function () { console.log('AGT2 origin ' + tag + ' on ' + port); });
