/**
 * Base de Conhecimento e Metadados de Governança Corporativa
 * Alimenta o Drawer Executivo, Busca Instantânea (Ctrl+K) e Indicadores Setoriais.
 */
window.ORG_METADATA = {
    defaultsByPillar: {
        governanca: {
            pillarLabel: "Governança & Alta Administração",
            badgeColor: "socios",
            manager: "Conselho & Diretoria Executiva",
            role: "Comitê Estratégico",
            headcount: "8 executivos",
            systems: ["BI Executivo", "Portal de Governança", "SGI ISO 9001"],
            kpis: ["EBITDA Consolidado", "Índice de Conformidade SGI", "ROI de Projetos Estratégicos"],
            responsibilities: [
                "Definição de diretrizes estratégicas plurianuais e alocação de capital.",
                "Monitoramento de riscos corporativos, auditoria independente e compliance.",
                "Aprovação de orçamentos anuais, fusões, parcerias e expansão operacional."
            ]
        },
        financeiro: {
            pillarLabel: "Diretoria Adm. Financeira",
            badgeColor: "suporte",
            manager: "Diretoria Administrativo-Financeira",
            role: "Gestão Corporativa & Backoffice",
            headcount: "42 colaboradores",
            systems: ["TOTVS Protheus ERP", "Power BI Financeiro", "Portal RH & Folha"],
            kpis: ["Ciclo de Conversão de Caixa", "Acuracidade Contábil & Fiscal", "SLA de Atendimento Interno"],
            responsibilities: [
                "Gestão integrada de tesouraria, controladoria, contabilidade fiscal e patrimônio.",
                "Administração de pessoal (RH/DP), suprimentos estratégicos e compras.",
                "Sustentação funcional dos módulos ERP TOTVS Protheus e governança de dados."
            ]
        },
        operacao: {
            pillarLabel: "Diretoria de Operações",
            badgeColor: "operacao",
            manager: "Diretoria Executiva de Operações",
            role: "Execução, Supply Chain & Engenharia",
            headcount: "380+ colaboradores",
            systems: ["WMS Logística", "Telemetria de Frota", "CMMS Manutenção", "TOTVS Protheus"],
            kpis: ["OTIF (On-Time In-Full)", "Disponibilidade de Frota & Ativos", "Taxa Zero de Acidentes (SESMT)"],
            responsibilities: [
                "Coordenação fim-a-fim da cadeia logística, armazenagem, expedição e distribuição.",
                "Operação de serviços de facilities, alimentação industrial e engenharia de manutenção.",
                "Garantia de conformidade técnica, regulatória, ambiental e segurança do trabalho."
            ]
        },
        comercial: {
            pillarLabel: "Diretoria Comercial & Jurídica",
            badgeColor: "dept",
            manager: "Diretoria Comercial & Novos Negócios",
            role: "Expansão, Licitações & Contratos",
            headcount: "28 colaboradores",
            systems: ["CRM Corporativo", "Plataforma de Licitações", "CLM Gestão de Contratos"],
            kpis: ["Taxa de Conversão de Editais", "Receita Recorrente (ARR)", "Prazo Médio de Homologação Jurídica"],
            responsibilities: [
                "Prospecção comercial B2B, contas privadas e participação em licitações públicas.",
                "Análise jurídica de editais, gestão de contratos e mitigação de riscos legais.",
                "Inteligência competitiva de mercado e abertura de novas frentes de negócio."
            ]
        }
    },

    nodes: {
        "Sócios": {
            pillar: "governanca",
            manager: "Assembleia de Sócios",
            role: "Proprietários & Acionistas",
            headcount: "4 sócios diretores",
            code: "GOV-01",
            systems: ["Portal de Governança", "BI Executivo"],
            kpis: ["Resultado Líquido Anual", "Distribuição de Dividendos", "Valor de Mercado (Valuation)"],
            responsibilities: [
                "Deliberação máxima sobre o contrato social, investimentos estruturais e sucessão.",
                "Aprovação das demonstrações financeiras auditadas e destinação de resultados."
            ]
        },
        "Conselho": {
            pillar: "governanca",
            manager: "Conselho Consultivo & Fiscal",
            role: "Órgão de Aconselhamento Estratégico",
            headcount: "5 conselheiros",
            code: "GOV-02",
            systems: ["Board Portal", "Relatórios de Auditoria"],
            kpis: ["Aderência ao Plano Estratégico", "Mitigação de Riscos Críticos"],
            responsibilities: [
                "Assessoramento técnico e estratégico aos sócios na tomada de decisões de longo prazo.",
                "Supervisão independente das práticas de governança, ética e sustentabilidade financeira."
            ]
        },
        "Gerente de Projetos": {
            pillar: "governanca",
            manager: "Coordenadoria de PMO",
            role: "Escritório de Projetos & Estratégia",
            headcount: "6 especialistas",
            code: "GOV-03",
            systems: ["MS Project / Jira", "Power BI PMO", "Confluence"],
            kpis: ["On-Time Project Delivery (%)", "Desvio Orçamentário de Capex (CPI)", "SPI (Schedule Performance)"],
            responsibilities: [
                "Padronização metodológica e acompanhamento do portfólio de projetos corporativos.",
                "Gestão de cronogramas críticos, riscos de implantação e reporte executivo ao Conselho."
            ]
        },
        "Qualidade e Riscos / Segurança / Compliance": {
            pillar: "governanca",
            manager: "Comitê de SGI & Compliance",
            role: "Sistema de Gestão Integrada",
            headcount: "9 auditores e analistas",
            code: "GOV-04",
            systems: ["Qualyteam / SGI", "Canal de Ética", "Matriz de Riscos ISO 31000"],
            kpis: ["Índice de Não-Conformidades (NC)", "Conformidade LGPD & Antissuborno", "Auditorias Concluídas no Prazo"],
            responsibilities: [
                "Manutenção das certificações ISO 9001, ISO 14001 e ISO 45001 em todas as unidades.",
                "Gestão de riscos operacionais, segurança da informação, integridade e compliance regulatório."
            ]
        },
        "Adm. Financeiro": {
            pillar: "financeiro",
            manager: "Diretor Administrativo-Financeiro (CFO)",
            role: "Diretoria Executiva",
            headcount: "42 colaboradores (5 áreas)",
            code: "FIN-00",
            systems: ["TOTVS Protheus ERP", "Power BI Financeiro", " Conciliação Bancária"],
            kpis: ["Liquidez Corrente", "Redução de Custos Fixos (%)", "Fechamento Contábil D+5"],
            responsibilities: [
                "Liderança estratégica de Finanças, Contabilidade, Compras, Patrimônio, RH-DP e ERP.",
                "Planejamento tributário, proteção de fluxo de caixa e relacionamento com instituições financeiras."
            ]
        },
        "Suporte Protheus": {
            pillar: "financeiro",
            manager: "Especialista Líder em ERP",
            role: "Sustentação TOTVS Protheus",
            headcount: "4 analistas de sistemas",
            code: "FIN-01",
            systems: ["TOTVS Protheus (ADVPL / TL++)", "Banco de Dados SQL Server", "Service Desk"],
            kpis: ["Disponibilidade do ERP (99.9%)", "Tempo Médio de Resolução de Chamados", "Entregas de Customizações"],
            responsibilities: [
                "Administração de ambientes, atualizações de release e customizações ADVPL no Protheus.",
                "Suporte funcional aos módulos SIGAFIN, SIGACOM, SIGACTB, SIGAGPE e SIGAEST."
            ]
        },
        "RH-DP": {
            pillar: "financeiro",
            manager: "Coordenação de Recursos Humanos",
            role: "Gestão de Pessoas & Departamento Pessoal",
            headcount: "8 analistas",
            code: "FIN-02",
            systems: ["TOTVS Protheus (SIGAGPE)", "eSocial / Ponto Eletrônico", "Plataforma ATS"],
            kpis: ["Turnover Mensal (%)", "Acuracidade da Folha (100%)", "Tempo de Fechamento de Vagas"],
            responsibilities: [
                "Processamento de folha de pagamento, encargos trabalhistas, férias, benefícios e eSocial.",
                "Recrutamento e seleção, integração (onboarding), clima organizacional e desenvolvimento."
            ]
        },
        "Compras": {
            pillar: "financeiro",
            manager: "Coordenação de Suprimentos",
            role: "Aquisições & Homologação de Fornecedores",
            headcount: "7 compradores",
            code: "FIN-03",
            systems: ["TOTVS Protheus (SIGACOM)", "Portal de Cotações B2B"],
            kpis: ["Saving de Compras (%)", "Lead Time de Pedido (PO)", "Índice de Fornecedores Homologados"],
            responsibilities: [
                "Condução de cotações, negociação de contratos de fornecimento e redução de custos (Saving).",
                "Avaliação de desempenho de fornecedores (IDF) e atendimento às requisições operacionais."
            ]
        },
        "Patrimônio": {
            pillar: "financeiro",
            manager: "Supervisão de Controle Patrimonial",
            role: "Gestão de Ativos Fixos",
            headcount: "4 analistas",
            code: "FIN-04",
            systems: ["TOTVS Protheus (SIGAATF)", "Coletor RFID / Código de Barras"],
            kpis: ["Acuracidade de Inventário Patrimonial", "Controle de Depreciação Mensal"],
            responsibilities: [
                "Tombamento, emplacamento, rastreabilidade e inventário físico de bens móveis e imóveis.",
                "Cálculo de depreciação, controle de transferências entre filiais e baixas patrimoniais."
            ]
        },
        "Financeiro": {
            pillar: "financeiro",
            manager: "Coordenação de Tesouraria",
            role: "Contas a Pagar, Receber & Fluxo de Caixa",
            headcount: "10 analistas",
            code: "FIN-05",
            systems: ["TOTVS Protheus (SIGAFIN)", "EDI Bancário / CNAB", "Cash Management"],
            kpis: ["Inadimplência (%)", "Previsibilidade de Fluxo de Caixa", "Pagamentos no Prazo (100%)"],
            responsibilities: [
                "Gestão diária do fluxo de caixa, conciliação bancária, faturamento e cobrança.",
                "Programação e execução de pagamentos a fornecedores, tributos e aplicações financeiras."
            ]
        },
        "Contabilidade": {
            pillar: "financeiro",
            manager: "Contador Geral (CRC)",
            role: "Escrituração Contábil & Fiscal",
            headcount: "9 contadores e analistas fiscais",
            code: "FIN-06",
            systems: ["TOTVS Protheus (SIGACTB / SIGAFIS)", "SPED Contábil/Fiscal", "Receitanet"],
            kpis: ["Entrega de Obrigações Acessórias no Prazo", "Zero Autuações Fiscais", "Fechamento de Balancete"],
            responsibilities: [
                "Apuração de impostos diretos e indiretos, transmissão de SPED, ECD, ECF e EFD-Contribuições.",
                "Elaboração de balanços patrimoniais, DRE e atendimento a auditorias externas."
            ]
        },
        "Operação": {
            pillar: "operacao",
            manager: "Diretor Executivo de Operações (COO)",
            role: "Diretoria Executiva",
            headcount: "380+ colaboradores",
            code: "OPE-00",
            systems: ["WMS", "TMS / Telemetria", "TOTVS Protheus", "Painel CCO 24/7"],
            kpis: ["SLA Global de Contratos", "Margem Operacional Bruta", "Produtividade por Unidade"],
            responsibilities: [
                "Comando integral das unidades de Logística, Serviços/Facilities, Alimentação, Engenharia e Meio Ambiente.",
                "Integração entre tecnologia operacional (TIC), planejamento e conformidade regulatória."
            ]
        },
        "TIC": {
            pillar: "operacao",
            manager: "Coordenação de TI & Infraestrutura",
            role: "Tecnologia da Informação e Comunicação",
            headcount: "8 especialistas",
            code: "OPE-01",
            systems: ["Firewall & Redes VPN", "Microsoft 365 / Azure", "Zabbix Monitoramento"],
            kpis: ["Uptime de Rede & Servidores (99.95%)", "SLA de Helpdesk N1/N2", "Segurança de Endpoints"],
            responsibilities: [
                "Gestão de redes, servidores, conectividade das bases operacionais, backups e cibersegurança.",
                "Suporte técnico de campo para coletores WMS, estações de trabalho e telecomunicações."
            ]
        },
        "Gestão Operacional": {
            pillar: "operacao",
            manager: "Coordenação de Planejamento e Controle",
            role: "PCP & Inteligência Operacional",
            headcount: "6 analistas",
            code: "OPE-02",
            systems: ["Power BI Operacional", "Planilhas de Dimensionamento"],
            kpis: ["Aderência ao Orçamento Operacional", "Eficiência de Escalas e Produtividade"],
            responsibilities: [
                "Monitoramento diário de indicadores de desempenho, dimensionamento de equipes e custos.",
                "Padronização de procedimentos operacionais padrão (POPs) e melhoria contínua (Lean)."
            ]
        },
        "Regulatório": {
            pillar: "operacao",
            manager: "Especialista em Assuntos Regulatórios",
            role: "Licenciamentos, Alvarás & Normas Técnicas",
            headcount: "5 analistas",
            code: "OPE-03",
            systems: ["Sistema de Controle de Licenças", "Órgãos ANVISA / IBAMA / CREA / Bombeiros"],
            kpis: ["100% de Alvarás e Licenças Vigentes", "Antecedência de Renovação (>60 dias)"],
            responsibilities: [
                "Obtenção e renovação de alvarás de funcionamento, licenças sanitárias, ambientais e AVCB.",
                "Interface técnica com órgãos fiscalizadores e garantia de habilitação técnica para licitações."
            ]
        },
        "Operações": {
            pillar: "operacao",
            manager: "Gerência Geral de Operações",
            role: "Núcleo Central de Execução",
            headcount: "360+ colaboradores em 5 verticais",
            code: "OPE-04",
            systems: ["CCO Operacional", "WMS / CMMS / SGI"],
            kpis: ["Cumprimento de SLA Contratual (>98.5%)", "Satisfação do Cliente (CSAT)"],
            responsibilities: [
                "Desdobramento tático das metas operacionais nas 5 frentes de execução: Logística, Serviços, Alimentação, Engenharia e Meio Ambiente."
            ]
        },
        "Logística": {
            pillar: "operacao",
            manager: "Gerência de Logística & Supply Chain",
            role: "Armazenagem, Frota e Distribuição",
            headcount: "145 colaboradores",
            code: "LOG-00",
            systems: ["WMS Enterprise", "TMS Roteirização", "Telemetria GPS"],
            kpis: ["OTIF Logístico", "Acuracidade de Estoque (>99.8%)", "Custo por Km Rodado"],
            responsibilities: [
                "Gestão integrada dos centros de distribuição, recebimento, armazenagem, separação, expedição e transporte."
            ]
        },
        "Serviços": {
            pillar: "operacao",
            manager: "Gerência de Facilities & Serviços",
            role: "Gestão de Contratos e Operações de Campo",
            headcount: "130 colaboradores",
            code: "SRV-00",
            systems: ["Portal de Facilities", "Controle de Ponto & Escalas 24/7"],
            kpis: ["SLA de Atendimento Predial", "Cobertura de Postos (100%)", "Avaliação de Qualidade"],
            responsibilities: [
                "Coordenação de atendimento, limpeza e conservação, segurança patrimonial, manutenção predial e supervisão de turnos A/B/C."
            ]
        },
        "Alimentação": {
            pillar: "operacao",
            manager: "Gerência de Nutrição & Alimentação Coletiva",
            role: "Cozinha Industrial & Refeitórios",
            headcount: "52 colaboradores",
            code: "ALI-00",
            systems: ["Gestão de Cardápios & Custos", "Controle Bromatológico ANVISA RDC 216"],
            kpis: ["Conformidade Sanitária (100%)", "Custo Médio por Refeição", "Índice de Resto-Ingesta (<3%)"],
            responsibilities: [
                "Produção de refeições coletivas, controle bromatológico rigoroso, gestão de despensa e atendimento em refeitórios."
            ]
        },
        "Engenharia": {
            pillar: "operacao",
            manager: "Gerência de Engenharia & Manutenção",
            role: "Projetos, Obras Civis, Elétrica & SESMT",
            headcount: "32 engenheiros e técnicos",
            code: "ENG-00",
            systems: ["AutoCAD / BIM", "MS Project Engenharia", "Gestão SST / NRs"],
            kpis: ["Cumprimento de Cronograma Físico-Financeiro", "Taxa de Frequência de Acidentes (Zero)"],
            responsibilities: [
                "Planejamento e execução de obras civis, instalações elétricas, automação predial e Segurança do Trabalho (SESMT)."
            ]
        },
        "Meio Ambiente": {
            pillar: "operacao",
            manager: "Coordenação de Meio Ambiente & ESG",
            role: "Sustentabilidade e Gestão de Resíduos",
            headcount: "6 especialistas",
            code: "AMB-00",
            systems: ["MTR / SINIR", "Indicadores ESG ISO 14001"],
            kpis: ["Destinação Correta de Resíduos (100%)", "Redução de Pegada Hídrica e Energética"],
            responsibilities: [
                "Execução do Plano de Gerenciamento de Resíduos Sólidos (PGRS), educação ambiental e relatórios de sustentabilidade."
            ]
        },
        "Comercial": {
            pillar: "comercial",
            manager: "Diretor Comercial & Novos Negócios (CCO)",
            role: "Diretoria Executiva",
            headcount: "28 colaboradores",
            code: "COM-00",
            systems: ["CRM Executivo", "Radar de Licitações", "BI Comercial"],
            kpis: ["Crescimento de Receita Anual (%)", "Win Rate em Licitações", "Backlog de Contratos"],
            responsibilities: [
                "Direcionamento comercial estratégico nos mercados público e privado, inteligência de preços e expansão."
            ]
        },
        "Gestão": {
            pillar: "comercial",
            manager: "Coordenação de Inteligência Comercial",
            role: "Pricing, Propostas & BI de Vendas",
            headcount: "5 analistas",
            code: "COM-01",
            systems: ["Power BI Comercial", "Simulador de Formação de Preços (BDI)"],
            kpis: ["Margem de Contribuição de Propostas", "Tempo de Elaboração de Orçamentos"],
            responsibilities: [
                "Estruturação de planilhas de custos e formação de preços, análise de viabilidade e gestão do funil de vendas."
            ]
        },
        "Jurídico": {
            pillar: "comercial",
            manager: "Coordenação Jurídica & Contratual",
            role: "Direito Administrativo, Licitatório e Societário",
            headcount: "6 advogados",
            code: "COM-02",
            systems: ["CLM Contratos", "Monitoramento de Diários Oficiais"],
            kpis: ["Sucesso em Impugnações e Recursos", "SLA de Revisão Contratual (<48h)"],
            responsibilities: [
                "Análise de editais sob a Lei 14.133/2021, elaboração de recursos administrativos, aditivos e blindagem contratual."
            ]
        },
        "Comercial / Lic. I": {
            pillar: "comercial",
            manager: "Gerência de Contas Públicas",
            role: "Licitações e Contratos Governamentais",
            headcount: "6 analistas de licitação",
            code: "COM-03",
            systems: ["Compras.gov.br", "Licitações-e", "Portal de Compras Públicas"],
            kpis: ["Volume de Pregões Disputados", "Taxa de Adjudicação / Homologação"],
            responsibilities: [
                "Captação de editais, cadastro de propostas, disputa em pregões eletrônicos e acompanhamento de atas de registro de preços."
            ]
        },
        "Comercial / Lic. II": {
            pillar: "comercial",
            manager: "Gerência de Contas Privadas (B2B)",
            role: "Vendas Corporativas e Indústria",
            headcount: "6 executivos de contas",
            code: "COM-04",
            systems: ["CRM B2B", "LinkedIn Sales Navigator"],
            kpis: ["Novos Contratos Fechados", "Net Revenue Retention (NRR)"],
            responsibilities: [
                "Atendimento consultivo a grandes contas privadas, negociação de escopos customizados e retenção de clientes."
            ]
        },
        "Novos Negócios": {
            pillar: "comercial",
            manager: "Gerência de Expansão & Parcerias",
            role: "Inovação, Consórcios e Novos Mercados",
            headcount: "5 especialistas",
            code: "COM-05",
            systems: ["Market Intelligence", "Pipeline de Inovação"],
            kpis: ["Receita de Novas Linhas de Serviço", "Parcerias Estratégicas Ativas"],
            responsibilities: [
                "Prospecção de novos segmentos regionais, estruturação de consórcios empresariais e desenvolvimento de soluções integradas."
            ]
        }
    }
};
