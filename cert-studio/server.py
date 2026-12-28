#!/usr/bin/env python3
import base64, json, os, re, threading, time, webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse

STUDIO_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(STUDIO_DIR)
PUBLIC_DB_PATH = os.path.join(REPO_ROOT, "src", "data", "certificates.json")
STUDIO_CFG_PATH = os.path.join(STUDIO_DIR, "studio-config.json")
ASSETS_DIR = os.path.join(STUDIO_DIR, "assets")
EXPORTS_DIR = os.path.join(STUDIO_DIR, "exports")
SIGN_PATH = os.path.join(ASSETS_DIR, "ceo-signature.png")
HOST, PORT = "127.0.0.1", 8787

os.makedirs(ASSETS_DIR, exist_ok=True)
os.makedirs(EXPORTS_DIR, exist_ok=True)

def load_json(path, fallback):
    if not os.path.exists(path):
        return fallback
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

class CertHandler(BaseHTTPRequestHandler):
    def _send_json(self, data, status=200):
        payload = json.dumps(data, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _send_file(self, filepath, content_type):
        if not os.path.exists(filepath):
            self.send_error(404, "File not found")
            return
        with open(filepath, "rb") as f:
            content = f.read()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        path = urlparse(self.path).path
        if path in ("/", "/index.html"):
            self._send_file(os.path.join(STUDIO_DIR, "index.html"), "text/html; charset=utf-8")
        elif path == "/api/db":
            self._send_json({
                "publicData": load_json(PUBLIC_DB_PATH, {}),
                "studio": load_json(STUDIO_CFG_PATH, {
                    "theme": "classic", "nameSize": 46, "qrStyle": "branded",
                    "signScale": 135, "signOffsetY": 0, "signOffsetX": 0,
                    "signCleanBg": True, "signThreshold": 215
                }),
                "hasSignature": os.path.exists(SIGN_PATH),
                "exportsDir": EXPORTS_DIR
            })
        elif path == "/assets/ceo-signature.png":
            self._send_file(SIGN_PATH, "image/png")
        else:
            self.send_error(404, "Not found")

    def do_POST(self):
        path = urlparse(self.path).path
        raw = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        if path == "/api/db":
            try:
                body = json.loads(raw.decode("utf-8"))
                if body.get("publicData") is not None:
                    with open(PUBLIC_DB_PATH, "w", encoding="utf-8") as f:
                        json.dump(body["publicData"], f, ensure_ascii=False, indent=2)
                if body.get("studio") is not None:
                    with open(STUDIO_CFG_PATH, "w", encoding="utf-8") as f:
                        json.dump(body["studio"], f, ensure_ascii=False, indent=2)
                self._send_json({"ok": True})
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, status=400)
        elif path == "/api/signature":
            try:
                data_url = json.loads(raw.decode("utf-8")).get("dataUrl", "")
                if "," in data_url:
                    data_url = data_url.split(",", 1)[1]
                with open(SIGN_PATH, "wb") as f:
                    f.write(base64.b64decode(data_url))
                self._send_json({"ok": True})
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, status=400)
        elif path == "/api/save-export":
            try:
                body = json.loads(raw.decode("utf-8"))
                safe_name = re.sub(r"[^a-zA-Z0-9._-]+", "_", os.path.basename(body.get("filename", "certificate.pdf")))
                b64 = body.get("base64", "")
                if "," in b64:
                    b64 = b64.split(",", 1)[1]
                out_path = os.path.join(EXPORTS_DIR, safe_name)
                with open(out_path, "wb") as f:
                    f.write(base64.b64decode(b64))
                self._send_json({"ok": True, "path": out_path})
            except Exception as e:
                self._send_json({"ok": False, "error": str(e)}, status=400)
        else:
            self.send_error(404, "Not found")

    def do_DELETE(self):
        if urlparse(self.path).path == "/api/signature":
            if os.path.exists(SIGN_PATH):
                os.remove(SIGN_PATH)
            self._send_json({"ok": True})
        else:
            self.send_error(404, "Not found")

    def log_message(self, format, *args):
        return

def open_browser():
    time.sleep(0.7)
    webbrowser.open(f"http://{HOST}:{PORT}")

if __name__ == "__main__":
    server = HTTPServer((HOST, PORT), CertHandler)
    print(f"\n  Hatrik Academy Private Certificate Studio")
    print(f"  -> Admin UI:    http://{HOST}:{PORT}")
    print(f"  -> Live JSON:   {PUBLIC_DB_PATH}")
    print(f"  -> PDF Exports: {EXPORTS_DIR}\n")
    threading.Thread(target=open_browser, daemon=True).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Server stopped.")
        server.server_close()
