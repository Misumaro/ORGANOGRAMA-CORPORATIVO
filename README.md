<div align="center">

# Organograma Corporativo & Governança Executiva

**Aplicação web interativa para mapeamento hierárquico multinível, visualização de governança corporativa e inspeção executiva de unidades operacionais.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563EB?style=flat-square&logo=github)](https://misumaro.github.io/ORGANOGRAMA-CORPORATIVO/)
[![WCAG 2.1 AA](https://img.shields.io/badge/Accessibility-WCAG_2.1_AA-059669?style=flat-square)](https://www.w3.org/WAI/WCAG21/quickref/)
[![Security Policy](https://img.shields.io/badge/Security-CSP_%2B_SRI_SHA384-0284C7?style=flat-square)](#segurança-e-conformidade)
[![Visual QA](https://img.shields.io/badge/Visual_QA-100%2F100_Pass-1D4ED8?style=flat-square)](#qualidade-e-verificação)
[![License: MIT](https://img.shields.io/badge/License-MIT-475569?style=flat-square)](https://opensource.org/licenses/MIT)

[Demonstração ao Vivo](https://misumaro.github.io/ORGANOGRAMA-CORPORATIVO/) · [Arquitetura](#arquitetura-e-fluxo-de-interação) · [Controles & Atalhos](#controles-e-atalhos-de-teclado) · [Contrato de Dados](#contrato-de-dados-jsdatajs) · [Execução Local](#execução-local)

</div>

---

## Visão Geral Visual

| Modo Claro (Swiss Enterprise Light) | Modo Escuro + Drawer Executivo (Dark Mode) |
| :---: | :---: |
| ![Preview Modo Claro](assets/preview-light.png) | ![Preview Modo Escuro e Drawer Executivo](assets/preview-dark-drawer.png) |
| *Expansão progressiva multinível com tubulação 3D e enquadramento inteligente.* | *Inspeção de metadados de governança (`FIN-01`) com contraste calibrado WCAG 2.1 AA.* |

---

## Contexto e Engenharia de Design

Geradores automáticos de organogramas falham quando precisam representar estruturas reais que combinam **governança executiva** (Sócios, Conselho, PMO, Compliance/SGI) com **operações intensivas** (68 unidades distribuídas entre Finanças, TIC, Regulatório, Logística, Facilities, Alimentação Industrial, Engenharia e Comercial).

Este projeto adota uma arquitetura de **Canvas Determinístico em CSS Grid + Coreografia Sequencial GSAP 3**, guiada pelos princípios de **Minimalism & Swiss Enterprise Style**:

1. **Revelação Progressiva Multinível (Progressive Disclosure):** Em vez de sobrecarregar a tela com dezenas de nós simultâneos, cada nível hierárquico só é revelado sob demanda (`Diretoria` → `Núcleo Operações` → `Vertical Especializada` → `Setores de Execução`).
2. **Ordem Cronológica Estrita (`Linha → Card → Linha → Card`):** Todos os conectores horizontais e verticais são elementos DOM reais estilizados como tubulação cilíndrica 3D. Nenhuma linha filha é desenhada antes de o cartão pai completar sua entrada.
3. **Preservação de Câmera (`Pan & Zoom` Estáveis):** Expandir ou recolher departamentos atualiza os limites do canvas sem resetar a posição (`panX`, `panY`) ou a escala escolhida pelo usuário, contando com ação dedicada de reenquadramento (**Centralizar**).
4. **Governança Orientada a Dados (`js/data.js`):** Cada unidade organizacional é vinculada a um catálogo de metadados executivos (código da unidade, liderança, efetivo/headcount, responsabilidades, KPIs/SLAs e sistemas como TOTVS Protheus, WMS e Power BI), inspecionável por meio de um Drawer lateral acessível.

---

## Arquitetura e Fluxo de Interação

```mermaid
flowchart TD
    subgraph UI["Camada de Apresentação & Canvas (index.html + css/styles.css)"]
        Toolbar["Toolbar Executiva\nBusca (Ctrl+K) · Filtros · Zoom · Centralizar · Tema · PDF"]
        Canvas["Canvas Interativo (#pan-container)\nPan & Drag (Mouse) + Zoom (Ctrl+Scroll) + Perspectiva 3D"]
        Drawer["Drawer Executivo (#detail-drawer)\nLiderança · Headcount · Escopo · KPIs · Sistemas"]
    end

    subgraph Tree["Hierarquia Multinível (68 Unidades Organizacionais)"]
        Gov["Alta Administração & Governança\nSócios · Conselho · PMO · Qualidade/SGI/Compliance"]
        Fin["Diretoria Adm. Financeira (+)\nSuporte Protheus · RH-DP · Compras · Patrimônio · Financeiro · Contabilidade"]
        Op["Diretoria de Operação (+)\nTIC · Gestão Operacional · Regulatório · Núcleo Operações (+)"]
        OpCore["5 Verticais Operacionais (+)\nLogística (+) · Serviços (+) · Alimentação (+) · Engenharia (+) · Meio Ambiente (+)"]
        Com["Diretoria Comercial (+)\nGestão · Jurídico · Licitações I e II · Novos Negócios"]
    end

    subgraph Engine["Motor de Coreografia & Estado (js/script.js + js/data.js)"]
        GSAP["GSAP 3 Timeline Engine\nSequência estrita: Tubo 3D -> Junção -> Desdobramento 3D do Card"]
        Meta["Catálogo de Governança (window.ORG_METADATA)\nMetadados por Pilar e por Unidade"]
    end

    Toolbar -->|"Filtro / Busca Instantânea"| Engine
    Gov --> Fin & Op & Com
    Op -->|"1º Clique"| OpCore
    Engine -->|"Controla scaleX/scaleY & rotationX"| Tree
    Tree -->|"Clique em Unidade Folha"| Drawer
    Meta -->|"Hidrata"| Drawer
```

---

## Funcionalidades Principais

| Capacidade | Especificação Técnica |
| :--- | :--- |
| **Expansão Multinível Passo a Passo** | Controle independente em 3 camadas: Diretorias (`#card-financeiro`, `#card-operacao`, `#card-comercial`), Núcleo Operacional (`#card-operacoes-core`) e as 5 verticais operacionais (`#card-op-logistica`, `#card-op-servicos`, `#card-op-alimentacao`, `#card-op-engenharia`, `#card-op-ambiente`). Ao recolher um nível superior, os sub-ramos internos são resetados para preservar a leitura progressiva. |
| **Tubulação Cilíndrica 3D & Nós de Junção** | Conectores de `4px` com sombreamento especular cilíndrico (`--pipe-grad-v`, `--pipe-grad-h`), projeção de sombra no plano e esferas metálicas (`radial-gradient`) nas bifurcações. |
| **Coreografia GSAP 3D (`rotationX`)** | Cartões entram com perspectiva tridimensional (`rotationX: -35 -> 0`, `transformPerspective: 800`, `ease: back.out(1.4)`), utilizando exclusivamente propriedades de compositor (`transform` e `opacity`). |
| **Spotlight Search com Auto-Expansão** | Normalização Unicode (`NFD`) em tempo real. Ao pesquisar um setor oculto (ex.: `SESMT`, `Protheus`, `Refeitórios`), o motor identifica e expande automaticamente apenas a cadeia ancestral necessária e destaca os nós correspondentes. |
| **Drawer Executivo de Governança** | Painel lateral (`role="dialog"`) alimentado por `window.ORG_METADATA` (`js/data.js`), exibindo código identificador, gestor responsável, headcount, atribuições, indicadores (KPIs) e stack de sistemas. |
| **Temas Claro & Escuro + Exportação PDF** | Alternância instantânea entre `data-theme="light"` (`#F8FAFC`) e `data-theme="dark"` (`#0B0F19`) persistida em `localStorage`, além de folha `@media print` em modo paisagem (*landscape*) para exportação vetorial em PDF. |

---

## Controles e Atalhos de Teclado

| Interação / Atalho | Ação Executada |
| :--- | :--- |
| <kbd>Ctrl</kbd> + <kbd>K</kbd> *(ou <kbd>⌘</kbd> + <kbd>K</kbd>)* | Move o foco imediatamente para o campo de **Busca Instantânea**. |
| <kbd>Esc</kbd> | Fecha o **Drawer Executivo** aberto ou limpa o filtro de busca ativo. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd> | Navega sequencialmente entre controles da barra superior e todos os cartões visíveis com anel `:focus-visible`. |
| <kbd>Enter</kbd> ou <kbd>Space</kbd> | Expande/recolhe um cartão com `+` (`role="button"`) ou abre o **Drawer Executivo** em um cartão de setor. |
| **Arrastar com Mouse** (`Click & Drag`) | Move livremente o canvas do organograma (`panX`, `panY`) em qualquer direção. |
| <kbd>Ctrl</kbd> + **Scroll do Mouse** | Aplica zoom progressivo (`14%` a `135%`) preservando a posição atual da câmera. |
| Botão **`Centralizar`** | Recalcula a escala ideal (*Fit-to-Screen*) e centraliza o organograma na viewport. |

---

## Estrutura do Repositório

```text
ORGANOGRAMA-CORPORATIVO/
├── index.html                  # Documento principal, CSP, SRI, Toolbar, Árvore ARIA e Drawer Executivo
├── css/
│   └── styles.css              # Design tokens (Light/Dark), Grid de 6 colunas, Tubulação 3D e @media print
├── js/
│   ├── data.js                 # Catálogo estruturado de governança (window.ORG_METADATA)
│   └── script.js               # Motor de câmera (Pan/Zoom), Timelines GSAP 3D, Busca e Drawer
├── assets/
│   ├── preview-light.png       # Captura oficial da interface em Modo Claro
│   └── preview-dark-drawer.png # Captura oficial em Modo Escuro com Drawer Executivo ativo
├── DEV/                        # Documentação operacional, especificação ativa e evidências de verificação
└── README.md                   # Documentação técnica do projeto
```

---

## Contrato de Dados (`js/data.js`)

Para atualizar informações executivas ou cadastrar metadados de uma unidade no **Drawer Lateral**, edite o objeto `window.ORG_METADATA` em [`js/data.js`](js/data.js):

```javascript
"Suporte Protheus": {
    pillar: "financeiro",
    code: "FIN-01",
    manager: "Especialista Líder em ERP",
    role: "Sustentação TOTVS Protheus",
    headcount: "4 analistas de sistemas",
    systems: ["TOTVS Protheus (ADVPL / TL++)", "Banco de Dados SQL Server", "Service Desk"],
    kpis: ["Disponibilidade do ERP (99.9%)", "Tempo Médio de Resolução de Chamados", "Entregas de Customizações"],
    responsibilities: [
        "Administração de ambientes, atualizações de release e customizações ADVPL no Protheus.",
        "Suporte funcional aos módulos SIGAFIN, SIGACOM, SIGACTB, SIGAGPE e SIGAEST."
    ]
}
```

> Unidades que não possuem entrada específica em `nodes` herdam automaticamente as diretrizes do seu respectivo pilar em `defaultsByPillar` (`governanca`, `financeiro`, `operacao` ou `comercial`).

---

## Execução Local

Por utilizar política **Content Security Policy (CSP)**, sirva o diretório raiz por meio de um servidor HTTP local:

```bash
# 1. Clone o repositório
git clone https://github.com/Misumaro/ORGANOGRAMA-CORPORATIVO.git
cd ORGANOGRAMA-CORPORATIVO

# 2. Inicie um servidor HTTP estático (Python 3)
python -m http.server 8090 --bind 127.0.0.1
```

Acesse no navegador: **`http://127.0.0.1:8090`**

---

## Segurança e Conformidade

* **Content Security Policy (CSP):** Declarada via `<meta http-equiv="Content-Security-Policy">`, restringindo origens de scripts (`'self'` e `https://cdnjs.cloudflare.com`), bloqueando plugins (`object-src 'none'`) e eliminando handlers JavaScript inline.
* **Subresource Integrity (SRI):** O pacote `gsap.min.js` (`3.12.2`) é validado por hash criptográfico `sha384-d+vyQ0dYcymoP8ndq2hW7FGC50nqGdXUEgoOUGxbbkAJwZqL7h+jKN0GGgn9hFDS` com `crossorigin="anonymous"`.
* **Prevenção de XSS no DOM:** A renderização de dados do Drawer Executivo utiliza exclusivamente `document.createElement` e `textContent`, sem uso de `innerHTML` com entradas dinâmicas.

---

## Qualidade e Verificação

O projeto passa pelos seguintes gates automatizados antes de cada publicação:

1. **Detector Determinístico de UI/UX (Impeccable CLI):** `0` anti-patterns e `0` avisos de contraste tipográfico.
2. **Playwright Visual QA Multi-Viewport:** `PASS (100/100)` em `390x844` (Mobile), `768x1024` (Tablet), `1280x800` (Laptop) e `1440x900` (Desktop) — `0` erros de console, `0` page errors, `0` overflow horizontal de documento e `100%` dos elementos interativos com nome acessível.
3. **Acessibilidade & Movimento Reduzido:** Conformidade com `@media (prefers-reduced-motion: reduce)`, desativando transições complexas e entregando o estado final imediatamente para usuários com sensibilidade vestibular.

---

## Licença e Autoria

Distribuído sob a licença **MIT**.

Desenvolvido por **Marlon Ferreira ([Misumaro](https://github.com/Misumaro))**.
