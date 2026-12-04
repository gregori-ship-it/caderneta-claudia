const withPWA = require("next-pwa")({
  dest: "public",
  register: false,
  buildExcludes: [/app-build-manifest\.json$/],
  runtimeCaching: [
    {
      // /api: nunca serve do cache, o resumo do mês tem que vir sempre fresco
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
    },
    {
      // imagens, fontes, CSS e JS: o que já baixou, reaproveita do cache
      urlPattern: ({ request }) =>
        ["image", "font", "style", "script"].includes(request.destination),
      handler: "CacheFirst",
    },
    {
      // navegação (abrir uma página): tenta a rede por até 3s, senão cai pro cache "paginas"
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 3,
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
