import type { NextRequest } from "next/server";

/**
 * MAINTENANCE MODE
 *
 * While this file exists, every request (pages, API, Studio, assets) gets a
 * static 503 maintenance page. To reopen the site, delete this file
 * (or set MAINTENANCE_MODE=off in the environment) and redeploy.
 */

const PAGE = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Site en maintenance · Le Combat d'Alya</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;background:#fdf9f6;color:#1c1b1a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}
  main{max-width:34rem}
  h1{font-family:Georgia,"Times New Roman",serif;font-size:2.25rem;line-height:1.2;margin:0 0 1rem;color:#864b51}
  p{font-size:1.0625rem;line-height:1.6;margin:0 0 .75rem;color:#524344}
  a{color:#864b51}
</style>
</head>
<body>
<main>
  <h1>Le site est en maintenance</h1>
  <p>Nous préparons de nouvelles améliorations. Le site sera de nouveau disponible très prochainement.</p>
  <p>Merci de votre patience et de votre soutien pour Alya.</p>
  <p>Une question ? <a href="mailto:contact@lecombatdalya.org">contact@lecombatdalya.org</a></p>
</main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (process.env.MAINTENANCE_MODE === "off") return;

  const isHead = request.method === "HEAD";
  return new Response(isHead ? null : PAGE, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": "3600",
      "cache-control": "no-store, max-age=0",
      "x-robots-tag": "noindex, nofollow, noarchive",
    },
  });
}

export const config = {
  // Everything, including /api, /studio, /_next and static files.
  matcher: "/:path*",
};
