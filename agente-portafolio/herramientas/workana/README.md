# Buscar proyectos recientes en Workana

Workana bloquea `curl` (pantalla de Cloudflare), pero carga con el Chromium de Playwright.

```bash
B="https://www.workana.com/jobs?category=design-multimedia&language=es"
node listar.js "$B" "$B&page=2" "$B&page=3" > proyectos.jsonl   # título, fecha, propuestas, presupuesto, link
node detalle.js urls.txt                                         # un link por línea: descripción completa y datos del cliente
```

Solo lectura de páginas públicas. No inicia sesión, no postula ni escribe a nadie.
