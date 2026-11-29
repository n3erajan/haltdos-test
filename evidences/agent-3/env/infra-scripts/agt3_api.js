// AGT3 API echo server (WAF-097/103/108 infra)
// Node built-in http, no deps. Endpoints:
//   GET/POST/PUT/DELETE /api/items
//   POST /api/auth/login {username,password} -> {token}
//   GET /api/auth/me (Authorization: Bearer <token>)
//   GET /swagger.json
//   GET /ws-check (probe used by WS tests)
var http = require('http');
var items = [{ id: 1, name: 'item1' }, { id: 2, name: 'item2' }];
var tokens = { 'agt3-test-token-1234': { user: 'agt3user', exp: Date.now() + 86400000 } };

function send(res, code, obj) {
  var body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body), 'X-AGT3-API': '1' });
  res.end(body);
}

var swagger = {
  openapi: '3.0.0',
  info: { title: 'AGT3 Test API', version: '1.0.0' },
  paths: {
    '/api/items': {
      get: { summary: 'List items', responses: { '200': { description: 'ok' } } },
      post: { summary: 'Create item', requestBody: { content: { 'application/json': { schema: { type: 'object', required: ['name'], properties: { name: { type: 'string', minLength: 2 } } } } } }, responses: { '201': { description: 'created' } } }
    },
    '/api/items/{id}': {
      get: { summary: 'Get item', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { '200': { description: 'ok' } } },
      delete: { summary: 'Delete item', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { '204': { description: 'deleted' } } }
    },
    '/api/auth/login': { post: { summary: 'Login', responses: { '200': { description: 'token' } } } },
    '/api/auth/me': { get: { summary: 'Who am I', security: [{ bearerAuth: [] }], responses: { '200': { description: 'ok' } } } }
  },
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer' } } }
};

var fs = require('fs');
function logReq(req) {
  var line = new Date().toISOString() + ' ' + req.method + ' ' + req.url + ' x-test-id=' + (req.headers['x-test-id'] || '-') + ' ua=' + (req.headers['user-agent'] || '-').slice(0, 30);
  fs.appendFileSync('/home/saugat/agt3-infra/api-access.log', line + '\n');
}
var server = http.createServer(function (req, res) {
  logReq(req);
  var u = new URL(req.url, 'http://localhost');
  var p = u.pathname;
  if (p === '/swagger.json') { return send(res, 200, swagger); }
  if (p === '/api/items' && req.method === 'GET') { return send(res, 200, items); }
  if (p === '/api/items' && req.method === 'POST') {
    var buf = '';
    req.on('data', function (c) { buf += c; });
    req.on('end', function () {
      try {
        var o = JSON.parse(buf);
        if (!o.name || typeof o.name !== 'string' || o.name.length < 2) { return send(res, 400, { error: 'name must be string(min 2)' }); }
        var it = { id: items.length + 1, name: o.name };
        items.push(it);
        return send(res, 201, it);
      } catch (e) { return send(res, 400, { error: 'invalid json' }); }
    });
    return;
  }
  if (p === '/api/items' && req.method === 'PUT') { return send(res, 405, { error: 'method not allowed' }); }
  var m = p.match(/^\/api\/items\/(\d+)$/);
  if (m) {
    var id = parseInt(m[1], 10);
    var it = items.find(function (x) { return x.id === id; });
    if (!it) { return send(res, 404, { error: 'not found' }); }
    if (req.method === 'GET') { return send(res, 200, it); }
    if (req.method === 'DELETE') { items = items.filter(function (x) { return x.id !== id; }); res.writeHead(204); res.end(); return; }
    return send(res, 405, { error: 'method not allowed' });
  }
  if (p === '/api/auth/login' && req.method === 'POST') {
    var b2 = '';
    req.on('data', function (c) { b2 += c; });
    req.on('end', function () {
      try {
        var cred = JSON.parse(b2);
        if (cred.username === 'agt3user' && cred.password === 'agt3pass') { return send(res, 200, { token: 'agt3-test-token-1234' }); }
        return send(res, 401, { error: 'bad credentials' });
      } catch (e) { return send(res, 400, { error: 'invalid json' }); }
    });
    return;
  }
  if (p === '/api/auth/me' && req.method === 'GET') {
    var h = req.headers['authorization'] || '';
    var tok = h.replace(/^Bearer\s+/i, '');
    if (tokens[tok]) { return send(res, 200, { user: tokens[tok].user }); }
    return send(res, 401, { error: 'invalid token' });
  }
  // unknown API path -> 404 (for discovery test)
  return send(res, 404, { error: 'not found', path: p });
});

server.listen(8090, '0.0.0.0', function () { console.log('AGT3 API listening on 8090'); });
