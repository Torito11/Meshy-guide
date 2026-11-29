# Cómo retomar

Para una sesión nueva de Claude (o esta misma después de una pausa):

1. Lee `MASTER_STATE.md` y luego `CURRENT_TASK.md`.
2. Lee el panel: `ArtifactData` con `action: "list"` y `url: https://claude.ai/artifact/SpP8seQT7q2nM3bMwpnXUG` para las colecciones `oportunidades`, `portafolio` y `actividad`. Ahí están las decisiones del usuario (estados "aprobada por el usuario", "rechazada", "propuesta enviada por el usuario", "cliente aceptó", etc.).
3. Si los skills no aparecen en la sesión, reinstálalos con `herramientas/instalar-skills.sh` (ver `TOOLS_AND_SKILLS.md`).
4. Revalida cualquier dato externo antes de usarlo: los sitios pueden haber cambiado.
5. Sigue con el "Siguiente paso concreto" de `CURRENT_TASK.md`. No repitas lo que está en `PROGRESS_LOG.md`.

## Contexto que no está en los archivos
- Desde el 2026-11-29 el entorno tiene internet sin restricciones (lo cambió el usuario) y el usuario autorizó navegar. Workana se lee con Playwright: ver `herramientas/workana/`. Para webs de negocios, si una descarga se bloquea, usa WebSearch con `allowed_domains`.
- Al publicar páginas para el usuario: si usan el nombre de un negocio real, entrégalas como archivo, no como link.

## Reanudación automática
Hubo un recordatorio programado que se disparó el 2026-11-29 a las 09:45 UTC; no queda otro programado. No detecta si la cuota se restableció: si al dispararse todavía no hay cuota, el usuario tendrá que escribir "continuar".
