import http from "node:http";

const PORT = process.env.PORT || 3000;
const APP_NAME = "<app-name>";
const SUBDOMAIN_NAME = "<subdomain-name>";
const ROOT_DOMAIN = "subdomainjavascript.net";
const FULL_DOMAIN = SUBDOMAIN_NAME ? `${SUBDOMAIN_NAME}.${ROOT_DOMAIN}` : ROOT_DOMAIN;
const SUBDOMAIN_URL = `https://${FULL_DOMAIN}`;
const ROOT_URL = `https://${ROOT_DOMAIN}`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || ROOT_DOMAIN}`);

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${APP_NAME} — ${ROOT_DOMAIN}</title>
</head>
<body>
  <h1>${APP_NAME}</h1>
  <p>Public Domain Registration Service</p>
  <p>Root Domain: <a href="${ROOT_URL}">${ROOT_URL}</a></p>
  <p>Subdomain: <code>${SUBDOMAIN_NAME}</code> — <a href="${SUBDOMAIN_URL}">${SUBDOMAIN_URL}</a></p>
</body>
</html>`);
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`${APP_NAME} (${ROOT_URL} / ${SUBDOMAIN_URL}) listening on http://localhost:${PORT}`);
});
