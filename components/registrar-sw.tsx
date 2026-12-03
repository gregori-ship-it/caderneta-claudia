"use client";

import { useEffect } from "react";

// Guarda a página atual no cache assim que o service worker fica pronto,
// para o PWA abrir com algo em tela mesmo sem rede.
export function RegistrarSw() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    async function registrar() {
      await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;

      const resposta = await fetch(window.location.href);
      if (resposta.ok && !resposta.redirected) {
        const cache = await caches.open("paginas");
        await cache.put(window.location.href, resposta);
      }
    }

    registrar();
  }, []);

  return null;
}
