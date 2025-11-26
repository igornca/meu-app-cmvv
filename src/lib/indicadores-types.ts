// Tipos para Indicadores Financeiros Essenciais (Premium)

export type TipoIndicador = 
  | 'fluxo_caixa'
  | 'dre'
  | 'ponto_equilibrio'
  | 'margem_lucro'
  | 'margem_contribuicao'
  | 'faturamento'
  | 'desperdicio'
  | 'turnover';

export type PeriodoAnalise = 'diario' | 'semanal' | 'mensal' | 'trimestral' | 'anual';

// ============= FLUXO DE CAIXA =============
export interface FluxoCaixa {
  id: string;
  periodo: Date;
  entradas: {
    vendas: number;
    recebimentosExtras: number;
    total: number;
  };
  saidas: {
    despesasFixas: number;
    despesasVariaveis: number;
    compras: number;
    total: number;
  };
  saldo: number;
  saldoAcumulado: number;
  variacao: number; // % vs período anterior
  insight: string;
}

export interface AlertaFluxoCaixa {
  tipo: 'negativo' | 'baixo' | 'critico';
  mensagem: string;
  diasNegativos: number;
  sugestao: string;
}

// ============= DRE GERENCIAL =============
export interface DREGerencial {
  id: string;
  periodo: Date;
  receitaBruta: number;
  impostos: number;
  receitaLiquida: number;
  custos: {
    cmv: number;
    maoObraDireta: number;
    total: number;
  };
  lucroBruto: number;
  despesasOperacionais: {
    fixas: number;
    variaveis: number;
    total: number;
  };
  lucroOperacional: number;
  despesasFinanceiras: number;
  receitasFinanceiras: number;
  lucroLiquido: number;
  margemLucro: number; // %
  variacao: number; // % vs período anterior
  insight: string;
}

// ============= PONTO DE EQUILÍBRIO =============
export interface PontoEquilibrio {
  id: string;
  periodo: Date;
  custosFixos: number;
  margemContribuicao: number; // %
  pontoEquilibrio: number; // valor em R$
  faturamentoAtual: number;
  percentualAtingido: number; // % do ponto de equilíbrio atingido
  diasParaAtingir?: number;
  variacao: number; // % vs período anterior
  insight: string;
  simulacoes: SimulacaoPontoEquilibrio[];
}

export interface SimulacaoPontoEquilibrio {
  cenario: string;
  reducaoCustosFixos: number; // %
  novoPontoEquilibrio: number;
  economia: number;
}

// ============= MARGENS =============
export interface MargemLucro {
  id: string;
  periodo: Date;
  lucroLiquido: number;
  receitaLiquida: number;
  margemPercentual: number;
  variacao: number; // % vs período anterior
  insight: string;
  alertaBaixaMargem: boolean;
}

export interface MargemContribuicao {
  id: string;
  periodo: Date;
  receita: number;
  custosVariaveis: number;
  margemPercentual: number;
  margemValor: number;
  variacao: number; // % vs período anterior
  insight: string;
  produtosMaisRentaveis: ProdutoRentabilidade[];
}

export interface ProdutoRentabilidade {
  nome: string;
  receita: number;
  custoVariavel: number;
  margemContribuicao: number;
  margemPercentual: number;
  ranking: number;
  alerta?: 'baixa' | 'media' | 'boa';
}

// ============= FATURAMENTO =============
export interface Faturamento {
  id: string;
  periodo: Date;
  totalVendas: number;
  vendasDelivery: number;
  vendasBalcao: number;
  vendasEventos: number;
  ticketMedio: number;
  totalTransacoes: number;
  variacao: number; // % vs período anterior
  projecao30Dias: number;
  insight: string;
  evolucao: EvolucaoFaturamento[];
}

export interface EvolucaoFaturamento {
  data: Date;
  valor: number;
  tipo: 'delivery' | 'balcao' | 'eventos';
}

// ============= DESPERDÍCIO =============
export interface Desperdicio {
  id: string;
  periodo: Date;
  pesoDescartado: number; // kg
  pesoTotalComprado: number; // kg
  percentualDesperdicio: number;
  custoEstimado: number;
  variacao: number; // % vs período anterior
  impactoCMV: number; // % de impacto no CMV
  insight: string;
  alertas: AlertaDesperdicio[];
  categorias: DesperdicioPorCategoria[];
}

export interface DesperdicioPorCategoria {
  categoria: 'carnes' | 'vegetais' | 'bebidas' | 'graos' | 'laticinios' | 'outros';
  pesoDescartado: number;
  percentual: number;
  custoEstimado: number;
}

export interface AlertaDesperdicio {
  tipo: 'alto' | 'crescente' | 'critico';
  mensagem: string;
  sugestao: string;
}

// ============= TURNOVER =============
export interface Turnover {
  id: string;
  periodo: Date;
  totalFuncionarios: number;
  desligamentos: number;
  admissoes: number;
  taxaTurnover: number; // %
  custoEstimadoSubstituicao: number;
  variacao: number; // % vs período anterior
  mediaMercado: number; // % média do setor
  insight: string;
  historico: HistoricoTurnover[];
}

export interface HistoricoTurnover {
  periodo: Date;
  taxa: number;
  desligamentos: number;
  motivos: MotivoDesligamento[];
}

export interface MotivoDesligamento {
  motivo: string;
  quantidade: number;
  percentual: number;
}

// ============= PARÂMETROS FINANCEIROS =============
export interface ParametrosFinanceiros {
  id: string;
  usuarioId: string;
  periodo: Date;
  custosFixos: number;
  custosVariaveis: number;
  vendas: number;
  impostos: number;
  cmv: number;
  despesasOperacionais: number;
  maoObraDireta: number;
  despesasFinanceiras: number;
  receitasFinanceiras: number;
  estoque: {
    pesoTotalComprado: number;
    pesoDescartado: number;
  };
  equipe: {
    totalFuncionarios: number;
    desligamentos: number;
    admissoes: number;
    custoMedioContratacao: number;
  };
  atualizadoEm: Date;
}

// ============= INDICADOR CONSOLIDADO =============
export interface Indicador {
  id: string;
  tipo: TipoIndicador;
  nome: string;
  descricao: string;
  formula: string;
  valor: number;
  unidade: string; // R$, %, kg, etc
  variacao: number; // % vs período anterior
  periodo: PeriodoAnalise;
  dataCalculo: Date;
  insight: string;
  dados: any; // dados específicos do indicador
  grafico: {
    tipo: 'linha' | 'barra' | 'donut' | 'area';
    dados: any[];
  };
}

// ============= RELATÓRIO EXECUTIVO =============
export interface RelatorioExecutivo {
  id: string;
  usuarioId: string;
  periodo: Date;
  indicadores: Indicador[];
  resumo: {
    saudeFiscal: 'excelente' | 'boa' | 'atencao' | 'critica';
    pontosFortesTop3: string[];
    pontosAtencaoTop3: string[];
    recomendacoesIA: string[];
  };
  geradoEm: Date;
  urlPDF?: string;
  urlExcel?: string;
}

// ============= SIMULAÇÃO =============
export interface Simulacao {
  id: string;
  indicadorTipo: TipoIndicador;
  cenario: string;
  parametrosAlterados: Record<string, number>;
  resultadoAtual: number;
  resultadoSimulado: number;
  impacto: number; // %
  descricao: string;
}
