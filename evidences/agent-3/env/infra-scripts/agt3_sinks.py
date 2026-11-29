#!/usr/bin/env python3
# AGT3 webhook receiver + SMTP sink + syslog collector (UDP)
# - HTTP POST receiver on 8099 -> appends JSON/body to /home/saugat/agt3-infra/webhook.log
# - FTP-style SMTP sink on 1025 -> appends conversation to /home/saugat/agt3-infra/smtp.log
# - UDP syslog collector on 1514 -> appends to /home/saugat/agt3-infra/syslog.log
import json, socketserver, threading, datetime, os, sys, http.server

BASE = '/home/saugat/agt3-infra'
os.makedirs(BASE, exist_ok=True)
def stamp(): return datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%S.%fZ')
def log(f, line):
    with open(os.path.join(BASE, f), 'a') as fh:
        fh.write(stamp() + ' ' + line + '\n')

class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self):
        l = int(self.headers.get('Content-Length', 0) or 0)
        body = self.rfile.read(l).decode('utf-8', 'replace') if l else ''
        rec = json.dumps({'ts': stamp(), 'path': self.path, 'headers': dict(self.headers), 'body': body[:4000]})
        log('webhook.log', rec)
        self.send_response(200); self.end_headers(); self.wfile.write(b'{"ok":true}')
    do_GET = do_POST

class S(socketserver.StreamRequestHandler):
    def handle(self):
        peer = self.client_address[0]
        log('smtp.log', 'CONN %s' % peer)
        self.wfile.write(b'220 agt3-smtp-sink ESMTP\r\n')
        while True:
            line = self.rfile.readline()
            if not line: break
            txt = line.decode('utf-8','replace').rstrip('\r\n')
            log('smtp.log', '%s %s' % (peer, txt))
            cmd = txt.split(' ')[0].upper()
            if cmd == 'EHLO' or cmd == 'HELO':
                self.wfile.write(b'250-agt3-sink\r\n250 OK\r\n')
            elif cmd == 'MAIL' or cmd == 'RCPT':
                self.wfile.write(b'250 OK\r\n')
            elif cmd == 'DATA':
                self.wfile.write(b'354 go ahead\r\n')
                data = []
                while True:
                    l2 = self.rfile.readline()
                    if not l2: break
                    if l2 == b'.\r\n': break
                    data.append(l2.decode('utf-8','replace'))
                self.wfile.write(b'250 queued\r\n')
                log('smtp.log', '%s DATA_BEGIN' % peer)
                for d in data: log('smtp.log', '%s | %s' % (peer, d.rstrip('\r\n')))
                log('smtp.log', '%s DATA_END' % peer)
            elif cmd == 'QUIT':
                self.wfile.write(b'221 bye\r\n'); break
            else:
                self.wfile.write(b'250 OK\r\n')

class U(socketserver.BaseRequestHandler):
    def handle(self):
        data = self.request[0]
        log('syslog.log', 'UDP514* %s' % data.decode('utf-8','replace').strip())

if __name__ == '__main__':
    threading.Thread(target=lambda: socketserver.ThreadingTCPServer(('0.0.0.0', 1025), S).serve_forever(), daemon=True).start()
    threading.Thread(target=lambda: socketserver.ThreadingTCPServer(('0.0.0.0', 8099), H).serve_forever(), daemon=True).start()
    socketserver.ThreadingUDPServer(('0.0.0.0', 1514), U).serve_forever()
