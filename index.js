export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/sub') {
      const host = url.hostname;
      const uuid = env.UUID || '9b2d4f6a-8c1e-4a7b-9d3f-2e5a6c8b1d04';
      const link = 'vless://' + uuid + '@' + host + ':443?encryption=none&security=tls&sni=' + host + '&fp=chrome&type=ws&host=' + host + '&path=%2F%3Fed%3D2560#xiaodou-vless';
      return new Response(btoa(link), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    try {
      const mod = await import('./_worker.js');
      const handler = mod.default;
      if (!handler || typeof handler.fetch !== 'function') {
        return new Response('edgetunnel: no default fetch handler', { status: 500 });
      }
      return await handler.fetch(request, env, ctx);
    } catch (e) {
      return new Response('edgetunnel error: ' + (e && e.stack ? e.stack : String(e)), { status: 500, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  }
};
