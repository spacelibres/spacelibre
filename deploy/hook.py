import hmac
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

secret = Path("/etc/spacelibre.key").read_bytes().strip()


class Hook(BaseHTTPRequestHandler):
    def do_POST(self):
        self.connection.settimeout(8)
        size = self.headers.get("Content-Length", "")
        if self.path != "/hooks/github" or not size.isdecimal() or len(size) > 8 or int(size) > 25000000:
            return self.send_error(400)
        body = self.rfile.read(int(size))
        expected = "sha256=" + hmac.digest(secret, body, "sha256").hex()
        if not hmac.compare_digest(expected.encode(), self.headers.get("X-Hub-Signature-256", "").encode()):
            return self.send_error(403)
        try:
            data = json.loads(body)
        except ValueError:
            return self.send_error(400)
        if data.get("repository", {}).get("full_name") != "spacelibres/spacelibre":
            return self.send_error(403)
        push = self.headers.get("X-GitHub-Event") == "push"
        if push and data.get("ref") == "refs/heads/main" and not data.get("deleted"):
            Path("/run/spacelibre-hook/pending").touch()
            self.send_response(202)
        else:
            self.send_response(204)
        self.end_headers()


HTTPServer(("127.0.0.1", 9891), Hook).serve_forever()
