# Как раздать JSON телеметрии War Thunder с игрового ПК на MacBook по Wi-Fi

Сам клиент War Thunder слушает порт `8111` только локально (`127.0.0.1:8111`), поэтому с MacBook напрямую на него не зайти. Нужен лёгкий прокси на игровом ПК.

## Шаг 1. Создай на игровом ПК (Windows) файл `wt_proxy.py`
Он использует только встроенный Python 3 (никаких `pip install` не нужно), раздаёт JSON в локальную сеть с заголовками CORS и при желании может отдавать и сам `index.html` приборки:

```python
from http.server import BaseHTTPRequestHandler, HTTPServer
import urllib.request

WT_BASE = "http://127.0.0.1:8111"
PORT = 8112

class ProxyHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path in ("/api/indicators", "/api/state"):
            target = WT_BASE + self.path.replace("/api", "")
            try:
                with urllib.request.urlopen(target, timeout=0.5) as resp:
                    data = resp.read()
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(data)
            except Exception as e:
                self.send_response(502)
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(str(e).encode())
        else:
            self.send_response(404)
            self.end_headers()

    def log_message(self, format, *args):
        pass  # тихий режим без спама в консоль

print(f"WT Proxy запущен на порту {PORT}...")
HTTPServer(("0.0.0.0", PORT), ProxyHandler).serve_forever()
```

## Шаг 2. Узнай локальный IP игрового ПК и разреши порт в Windows
1. На игровом ПК открой `cmd` и введи:
   `ipconfig`
   Найди строку **IPv4-адрес** (обычно вида `192.168.31.XXX` или `192.168.1.XXX`).
2. Запусти:
   `python wt_proxy.py`
   *(Если Windows спросит разрешение Брандмауэра для Python в частной сети — нажми **Разрешить доступ**).*

## Шаг 3. Проверь на MacBook
Открой в браузере на MacBook:
- `http://192.168.31.XXX:8112/api/indicators`
- `http://192.168.31.XXX:8112/api/state`

Если видишь живой JSON — всё работает! Дальше наша приборка на MacBook просто стучится по этому адресу.
