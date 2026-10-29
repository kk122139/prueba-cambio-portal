"""Vista de administrador ficticio. No usa credenciales ni servicios de Supabase."""
import http.server
import argparse
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
PORT = 8091


class DemoHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.html': 'text/html; charset=utf-8',
                      '.js': 'application/javascript; charset=utf-8',
                      '.css': 'text/css; charset=utf-8'}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        # Las operaciones de red de la demo no pueden salir hacia Supabase.
        self.send_header('Content-Security-Policy', "connect-src 'self' data: blob:; form-action 'self'; object-src 'none'")
        super().end_headers()

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if any(part.startswith('.') for part in Path(path).parts if part not in ('/', '\\')):
            return self.send_error(403)
        if path == '/js/supabase-client.js':
            return self.respond((ROOT / 'dev/admin-demo-client.js').read_bytes(), 'application/javascript; charset=utf-8')
        if path.endswith('/supabase-config.js'):
            return self.respond(b'export async function getSupabase(){throw new Error("Servicios reales deshabilitados en demo local");}', 'application/javascript; charset=utf-8')
        if path in ('/', '/index.html'):
            content = (ROOT / 'index.html').read_text(encoding='utf-8-sig')
            banner = '<aside role="status" data-admin-demo style="position:fixed;bottom:0;left:0;right:0;z-index:20000;background:#075985;color:white;text-align:center;padding:6px;font:13px Arial">DEMO LOCAL · Administrador ficticio · Sin conexión a Supabase · Al recargar se reinician los datos</aside>'
            content = content.replace('<body>', '<body>' + banner, 1)
            return self.respond(content.encode('utf-8'), 'text/html; charset=utf-8')
        super().do_GET()

    def respond(self, content, content_type):
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(content)))
        self.end_headers()
        self.wfile.write(content)


class DemoServer(http.server.ThreadingHTTPServer):
    request_queue_size = 64


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=PORT)
    args = parser.parse_args()
    with DemoServer(('127.0.0.1', args.port), DemoHandler) as server:
        print(f'Demo administrador: http://127.0.0.1:{server.server_port}/ - Datos ficticios en memoria', flush=True)
        server.serve_forever()
