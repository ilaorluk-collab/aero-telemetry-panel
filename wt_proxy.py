# Прокси телеметрии War Thunder: игровой ПК (Windows) -> Mac по Wi-Fi.
# Игра слушает только 127.0.0.1:8111, поэтому этот файл запускается на Windows.
#
#   python wt_proxy.py
#   (если python не находится: py wt_proxy.py)
#
# На маке проверить:
#   http://192.168.31.105:8112/api/indicators
#   http://192.168.31.105:8112/api/state
# Если Windows спросит брандмауэр — разрешить Python в частной сети.

from http.server import BaseHTTPRequestHandler, HTTPServer
from socketserver import ThreadingMixIn
import urllib.request

WT_BASE = "http://127.0.0.1:8111"
PORT = 8112


class ProxyHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path in ("/api/indicators", "/api/state"):
            target = WT_BASE + path.replace("/api", "", 1)
            try:
                with urllib.request.urlopen(target, timeout=0.5) as resp:
                    data = resp.read()
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(data)
            except Exception as e:
                self.send_response(502)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(str(e).encode("utf-8", "replace"))
        else:
            self.send_response(404)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()

    def log_message(self, format, *args):
        pass


class ThreadingServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True


if __name__ == "__main__":
    print(f"WT Proxy слушает 0.0.0.0:{PORT}")
    print("С мака: http://<IPv4 этого ПК>:8112/api/state")
    print("Сейчас в панели по умолчанию: http://192.168.31.105:8112")
    ThreadingServer(("0.0.0.0", PORT), ProxyHandler).serve_forever()
