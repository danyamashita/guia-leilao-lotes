"use client";

import { useState } from "react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const shareData = {
      title: "Guia rápido do leilão",
      text: "Comparativo de 13 lotes com preços e limites recomendados.",
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <button className="share-button" type="button" onClick={share}>
      <span aria-hidden="true">↗</span>
      {copied ? "Link copiado" : "Compartilhar guia"}
    </button>
  );
}
