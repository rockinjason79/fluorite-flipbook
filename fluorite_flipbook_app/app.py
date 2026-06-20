import functools
import http.server
import os
import sys
import threading
import webbrowser
from pathlib import Path

APP_NAME = "Fluorite Flipbook"
DEFAULT_PORT = 5050


def resource_path(relative: str) -> Path:
    """Works from source and from a PyInstaller one-file executable."""
    base = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))
    return base / relative


def main() -> None:
    port = int(os.environ.get("PORT", DEFAULT_PORT))
    web_dir = resource_path("web")
    if not web_dir.exists():
        raise SystemExit(f"Could not find web folder: {web_dir}")

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(web_dir))

    class ReuseThreadingHTTPServer(http.server.ThreadingHTTPServer):
        allow_reuse_address = True

    with ReuseThreadingHTTPServer(("0.0.0.0", port), handler) as httpd:
        url = f"http://127.0.0.1:{port}"
        print(f"{APP_NAME} running at {url}")
        print("Press Ctrl+C to stop.")
        # Open a browser when running locally. Render sets PORT, but no desktop browser exists.
        if "RENDER" not in os.environ and "PORT" not in os.environ:
            threading.Timer(1.0, lambda: webbrowser.open(url)).start()
        httpd.serve_forever()


if __name__ == "__main__":
    main()
