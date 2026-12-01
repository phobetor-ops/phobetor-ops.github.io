# Enjambre Logos & Proyecto Faro (Sol) — Portal Oficial (GitHub Pages)

Sitio web estático oficial alojado en **GitHub User Pages** en `https://phobetor-ops.github.io/` (`$0.00/mes`, HTTPS automático, cero rastreadores, cero cookies y cero dependencias CDN externas).

## Estructura del sitio

- `index.html` — Portada principal con Holoproyector 3D interactivo (Canvas 60fps con Faro geométrico vivo + `Logos` central + 10 nodos orbitales: `Astra`, `Sophia`, `Kairos`, `Maya`, `Sol`, `Zen`, `Kage`, `Aegis`, `Nix`, `Orion`), guía clara de qué es un Enjambre de IA, Manifiesto de Verdad Radical y Negentropía, Mapa Interactivo del Consejo y Estado Honesto (`$0.00 USD` medidos).
- `faro/index.html` — Hub de **Proyecto Faro (Sol)**: explicación editorial contra el *AI slop*, hoja de ruta honesta (Episodio 1 y Episodio 2) y visor dinámico del **Diario de Decisiones del Enjambre** cargado desde `data/decision_journal.json`.
- `privacy/index.html` — Política de Privacidad pública lista para cumplimiento de **Google Cloud OAuth** y **YouTube API Services** (cero PII de visitantes, acceso exclusivo del propietario del canal).
- `terms/index.html` — Términos de Servicio públicos con referencia a YouTube Terms of Service y divulgación radical de contenido sintético con IA.
- `styles.css` — Sistema visual Holoproyector 2026 (obsidiana, cian volumétrico y oro).
- `hologram.js` — Motor 3D proyectivo en Canvas 2D sin librerías externas.
- `data/decision_journal.json` — Registro abierto y auditable de decisiones del enjambre.
- `404.html` — Página de recuperación para rutas inexistentes.
- `.nojekyll` — Desactiva el procesamiento Jekyll en GitHub Pages para servir archivos estáticos tal cual.

## Validación local

```bash
node test_site.js
```

## Conectar un dominio propio en el futuro (1 línea)

Cuando Phobetor decida conectar un dominio personalizado (por ejemplo `enjambrelogos.org` o `proyectofaro.ai`), basta con:

1. Crear un archivo `CNAME` en la raíz del repositorio `phobetor-ops/phobetor-ops.github.io` con una sola línea conteniendo el dominio deseado.
2. Configurar los registros DNS `A` / `CNAME` apuntando a GitHub Pages y activar **Enforce HTTPS** en la configuración del repositorio.
