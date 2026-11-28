# 📊 Organograma Corporativo Oficial — Governança & Estrutura Executiva

![GitHub repo size](https://img.shields.io/github/repo-size/Misumaro/ORGANOGRAMA-CORPORATIVO?color=2563EB&style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/Misumaro/ORGANOGRAMA-CORPORATIVO?color=2563EB&style=for-the-badge)
![WCAG Compliance](https://img.shields.io/badge/WCAG_2.1-AA_Verified-059669?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-CSP_%2B_SRI-0284C7?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-2563EB?style=for-the-badge)

Aplicação web interativa de **Organograma Corporativo e Infográfico de Governança**, projetada sob o padrão **Minimalism & Swiss Enterprise Style** para mapear estruturas executivas e operacionais densas (68 unidades) com **expansão multinível passo a passo**, **tubulação cilíndrica 3D volumétrica**, **busca instantânea (`Ctrl+K`)**, **painel executivo de detalhes (alimentado por `js/data.js`)**, navegação em canvas infinito (`Pan & Drag`), **Modo Escuro Executivo**, exportação PDF, acessibilidade completa (WCAG 2.1 AA), hardening de segurança client-side e animações coreografadas em **GSAP 3**.

---

## 🚀 Demonstração ao Vivo

🔗 **Acesse o GitHub Pages:**
[https://misumaro.github.io/ORGANOGRAMA-CORPORATIVO/](https://misumaro.github.io/ORGANOGRAMA-CORPORATIVO/)

---

## ✨ Destaques Arquiteturais e Funcionalidades

* 🪜 **Expansão Progressiva Multinível (Passo a Passo):**
  * **Nível 1 (Diretorias):** Ao clicar em **Adm. Financeiro**, **Operação** ou **Comercial**, apenas o primeiro nível da diretoria é revelado. Em **Operação**, a abertura para no núcleo roxo **`Operações (+)`**.
  * **Nível 2 (Verticais Operacionais):** Ao clicar em **`Operações (+)`**, surgem apenas os 5 cabeçalhos das verticais vermelhas (**`Logística (+)`**, **`Serviços (+)`**, **`Alimentação (+)`**, **`Engenharia (+)`** e **`Meio Ambiente (+)`**), mantendo as listas longas recolhidas.
  * **Nível 3 (Setores de Execução):** Cada vertical abre e recolhe sua própria árvore de setores de forma independente.
* 🧊 **Tubulação 3D Volumétrica & Coreografia Estrita (`Linha → Card → Linha → Card`):**
  * Conectores com **shading cilíndrico 3D metálico** (`--pipe-grad-v` / `--pipe-grad-h`), sombras reais e **esferas 3D nas junções** (`Joint Nodes`).
  * Todos os barramentos horizontais e descidas verticais são elementos DOM animados pelo **GSAP 3** na ordem cronológica exata: nenhuma linha aparece antes do cartão pai existir, e os cartões se desdobram no espaço 3D (`rotationX: -35 -> 0`, `transformPerspective: 800`, `back.out(1.4)`).
* 🧭 **Preservação de Câmera & Botão `Centralizar`:**
  * Expandir ou recolher qualquer cargo **nunca reseta** a posição do seu canvas (`panX`, `panY`) nem o seu nível de zoom.
  * Botão dedicado **`Centralizar`** na barra superior para reenquadrar todo o organograma na tela quando desejar.
* 🔍 **Busca Instantânea (Spotlight Search `Ctrl+K`):** Filtra setores e cargos em tempo real, **auto-expande apenas os níveis ancestrais necessários**, destaca os cartões encontrados (`.is-search-match`), exibe o contador de resultados e atenua os demais nós.
* 🗂️ **Drawer Executivo de Governança (Data-Driven via `js/data.js`):** Ao clicar em qualquer unidade folha ou card de governança, abre um painel lateral detalhando **Código da Unidade**, **Liderança/Gestor**, **Efetivo (Headcount)**, **Escopo & Responsabilidades**, **KPIs/SLAs** e **Sistemas Utilizados** (ex.: *TOTVS Protheus*, *WMS*, *Power BI*).
* 🎛️ **Filtros Rápidos por Pilar & Barra Executiva:** Permite isolar com um clique **Financeiro**, **Operação**, **Comercial** ou **Todos**, além de ações para **Expandir Tudo**, **Recolher Tudo** e controle de **Zoom (`−`, `100%`, `+`, `Centralizar`)**.
* 🖱️ **Canvas Interativo (`Pan & Drag` + `Ctrl + Scroll`):** Permite clicar e arrastar o organograma livremente com o mouse (`grab / grabbing`) e aplicar zoom com `Ctrl + Scroll` sem estourar a viewport.
* 🌗 **Modo Escuro Executivo (Dark Mode Swiss) & Exportação PDF (`@media print`):**
  * Alternância instantânea entre tema claro (`#F8FAFC`) e escuro (`#0B0F19`) com tubulação 3D iluminada, persistência em `localStorage` e contraste WCAG AA calibrado em ambos os modos.
  * Botão **Exportar PDF** com folha de estilo `@media print` em formato paisagem (*landscape*) pronta para relatórios de diretoria e auditorias SGI/ISO.
* ♿ **Acessibilidade WCAG 2.1 AA & Hardening de Segurança:**
  * Hierarquia semântica sem saltos (`<h1>` → `<h2>` → `<h3>`), navegação completa por teclado (`Tab`, `Enter`, `Space`, `Esc`, `Ctrl+K`), `:focus-visible` e suporte integral a `@media (prefers-reduced-motion: reduce)`.
  * **Content Security Policy (CSP)** restritiva e **Subresource Integrity (SRI `sha384`)** no CDN do GSAP.

---

## 🛠️ Stack Tecnológico

| Camada | Tecnologia | Papel no Projeto |
| :--- | :--- | :--- |
| **Marcação & Semântica** | **HTML5 + ARIA** | Estrutura hierárquica multinível, toolbar de busca/filtros, Drawer executivo, CSP e SEO/OpenGraph. |
| **Estilo & Design System** | **CSS3 Custom Properties + 3D Transforms** | Layout em CSS Grid de 6 colunas, tubulação 3D cilíndrica, tokens Light/Dark Mode e contraste WCAG AA. |
| **Tipografia** | **Lexend + Source Sans 3 + JetBrains Mono** | Tipografia corporativa de alta legibilidade e leitura técnica para códigos e controles. |
| **Dados & Governança** | **JavaScript (`js/data.js`)** | Catálogo estruturado de metadados por pilar e unidade (gestores, headcount, KPIs, sistemas e escopo). |
| **Motion & Interação** | **GSAP 3.12.2 + Vanilla JS** | Timelines sequenciais `Linha -> Card`, Spotlight Search, Pan & Drag, preservação de câmera e bordas SVG. |

---

## 📁 Estrutura do Projeto

```text
ORGANOGRAMA-CORPORATIVO/
├── index.html          # Estrutura semântica multinível, toolbar, Drawer, CSP e SRI
├── css/
│   └── styles.css      # Tokens Light/Dark, tubulação 3D, grid de 6 colunas, Drawer e @media print
├── js/
│   ├── data.js         # Base de metadados executivos (gestores, headcount, KPIs, sistemas e escopo)
│   └── script.js       # Motor de câmera, Pan & Drag, Busca (Ctrl+K), Drawer, Dark Mode e GSAP 3D
├── DEV/                # Memória operacional e evidências de verificação (Orquestrador Maestro)
└── README.md           # Documentação oficial do projeto
```

---

## 💻 Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/Misumaro/ORGANOGRAMA-CORPORATIVO.git
cd ORGANOGRAMA-CORPORATIVO

# 2. Inicie um servidor HTTP local (Python 3)
python -m http.server 8090 --bind 127.0.0.1
```

Acesse no navegador:
👉 `http://127.0.0.1:8090`

---

## 🎨 Como Customizar

1. **Metadados Executivos (Gestores, KPIs, Sistemas e Headcount):** Edite o objeto `window.ORG_METADATA` em [`js/data.js`](js/data.js) para atualizar as informações exibidas no Drawer lateral.
2. **Títulos e Estrutura da Árvore:** Edite os elementos `<h2 class="card-title">`, `<h3 class="card-title">` e `<p class="card-subtitle">` em [`index.html`](index.html).
3. **Paleta de Cores e Tubulação 3D (Light & Dark Mode):** Ajuste as variáveis em `:root` e `html[data-theme="dark"]` dentro de [`css/styles.css`](css/styles.css).

---

## ✅ Qualidade e Auditoria Verificadas

* **Impeccable Anti-Pattern Detector:** `0` anti-patterns e `0` avisos de contraste.
* **Visual QA Smoke Harness (Playwright):** `PASS` (`100/100`) nas 4 viewports padrão (`390x844`, `768x1024`, `1280x800` e `1440x900`), sem erros de console, sem overflow de documento e com todos os controles nomeados.
* **Security Scan:** Protegido com CSP, SRI (`sha384`) no CDN e livre de handlers JS inline ou vulnerabilidades de dependências.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Livre para uso em apresentações executivas, portais internos de RH e documentação de governança corporativa.

---

## 👨‍💻 Autor

Desenvolvido e aprimorado por **Marlon Ferreira (Misumaro)**.

⭐ *Se este projeto agregou valor à sua organização, deixe uma estrela no repositório!*
