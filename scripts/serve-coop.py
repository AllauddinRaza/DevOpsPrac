#!/usr/bin/env python3
"""Optional local server with COOP/COEP headers for self-hosted WebVM (CheerpX) embedding."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

class COOPHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        super().end_headers()

if __name__ == "__main__":
    print("Serving with COOP/COEP headers at http://127.0.0.1:8000")
    ThreadingHTTPServer(("127.0.0.1", 8000), COOPHandler).serve_forever()
