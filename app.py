from http.server import SimpleHTTPRequestHandler, HTTPServer
import os
os.chdir("public")
class Handler(SimpleHTTPRequestHandler):
    pass
print("1989SHACK Python server on http://localhost:3000")
HTTPServer(("0.0.0.0", 3000), Handler).serve_forever()