# DEV Context

## Stack & Arquitetura
- **Tipo:** Aplicação web estática de Infográfico / Organograma Corporativo (`HTML5`, `CSS3 Grid`, `Vanilla JS`, `SVG`, `GSAP 3.12.2`).
- **Layout:** Grid fixo de 6 colunas (`repeat(6, 300px)`) com linhas de conexão posicionadas estruturalmente e enquadramento responsivo via `applyScaleAndLayout()` (`translate3d` + `scale`).
- **Design System:** Minimalism & Swiss Enterprise Style (extraído de `ui-ux-pro-max` e `ui-skills`), usando `Lexend`, `Source Sans 3` e `JetBrains Mono`, com tokens `--hover-text-*` calibrados para WCAG 2.1 AA (`>= 4.5:1`).

## Comandos de Execução e Verificação
- **Servidor Local:** `python -m http.server 8090 --bind 127.0.0.1`
- **Detector de Anti-Patterns (Impeccable):** `node "D:\Repositorio\SITE\impeccable-main\impeccable-main\cli\bin\cli.js" detect "C:\Users\Marlo\Videos\ORGANOGRAMA-CORPORATIVO-main"`
- **Visual QA Multi-Viewport:** `node "C:\Users\Marlo\.orquestrador\skills\skill-frontend-excellence\scripts\visual-qa.mjs" --url "http://127.0.0.1:8090" --playwright "C:\Users\Marlo\OneDrive\Documentos\career-ops-main\node_modules\playwright" --out "C:\Users\Marlo\Videos\ORGANOGRAMA-CORPORATIVO-main\.frontend-excellence\visual-qa"`
- **Security Scan:** `cmd /c ""C:\Users\Marlo\.orquestrador\skills\skill-saas-security-scan\scripts\saas-security-scan.cmd" "C:\Users\Marlo\Videos\ORGANOGRAMA-CORPORATIVO-main" --authorized-local-repo"`

## Restrições
- Não converter `.org-grid` de CSS Grid para Flexbox.
- Manter cálculo de `updateAllBorders()` antes da animação GSAP para que os contornos SVG apareçam desde o primeiro frame.
