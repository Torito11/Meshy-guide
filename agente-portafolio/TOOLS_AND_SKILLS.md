# Herramientas y skills

## Skills instalados (2026-11-29)
| Skill | Origen | Versión | Qué hace | Cuándo usarlo | Riesgos |
|---|---|---|---|---|---|
| seo-audit | github.com/coreyhaines31/marketingskills (MIT) | commit 2bf95ed | Auditoría SEO técnica, on-page y local | Revisar cómo aparece un negocio en Google | Autor externo; solo texto. Menciona herramientas de pago del autor, no usarlas sin aprobación |
| cro | mismo repo | commit 2bf95ed | Análisis de conversión de páginas | Rediseñar páginas para que la gente reserve o compre | Igual |
| copywriting | mismo repo | commit 2bf95ed | Textos comerciales sin promesas sin respaldo | Escribir textos de páginas y propuestas | Igual |
| webapp-testing | github.com/anthropics/skills (oficial) | commit e4bb5d9 | Pruebas con Playwright | Revisar demos en celular y computadora | Script que levanta servidores locales; revisado |

Se instalan copiando a `~/.claude/skills/`, que se borra cuando el entorno se recicla. Para reinstalar: `bash agente-portafolio/herramientas/instalar-skills.sh`.

## Ya disponibles en el entorno
frontend-design, artifact-design, design-critique, accessibility-audit, ux-writing, ux-strategy, dataviz.

## Revisados y no instalados
- rampstackco/claude-skills, inhouseseo/superseo-skills: repiten lo que cubre marketingskills.
- AgriciDaniel/claude-seo: 25 sub-skills y 18 agentes; demasiado grande para lo que se necesita.
- anthropics/skills theme-factory: redundante con frontend-design.

## Herramientas del entorno
- Playwright con Chromium (preinstalado).
- WebSearch: funciona. Lectura directa de sitios de terceros: bloqueada por seguridad.
- Artifacts privados con base de datos (panel).
