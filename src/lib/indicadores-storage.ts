// Storage e Mock para Indicadores Financeiros Essenciais

import {
  FluxoCaixa,
  DREGerencial,
  PontoEquilibrio,
  MargemLucro,
  MargemContribuicao,
  Faturamento,
  Desperdicio,
  Turnover,
  ParametrosFinanceiros,
  Indicador,
  RelatorioExecutivo,
  ProdutoRentabilidade,
  DesperdicioPorCategoria,
  HistoricoTurnover,
  EvolucaoFaturamento,
  SimulacaoPontoEquilibrio
} from './indicadores-types';

// ============= SEEDS DE TESTE =============

// Gerar dados dos últimos 6 meses
const gerarDatasMeses = (meses: number): Date[] => {
  const datas: Date[] = [];
  const hoje = new Date();
  for (let i = meses - 1; i >= 0; i--) {
    const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
    datas.push(data);
  }
  return datas;
};

const meses = gerarDatasMeses(6);

// ============= FLUXO DE CAIXA =============
export const mockFluxoCaixa: FluxoCaixa[] = meses.map((data, index) => {
  const vendas = 85000 + Math.random() * 25000;
  const recebimentosExtras = 2000 + Math.random() * 3000;
  const despesasFixas = 35000 + Math.random() * 5000;
  const despesasVariaveis = 18000 + Math.random() * 7000;
  const compras = 22000 + Math.random() * 8000;
  
  const entradas = vendas + recebimentosExtras;
  const saidas = despesasFixas + despesasVariaveis + compras;
  const saldo = entradas - saidas;
  
  const variacao = index > 0 ? ((saldo - (meses[index - 1] ? 10000 : saldo)) / Math.abs(saldo)) * 100 : 0;

  return {
    id: `fc-${index}`,
    periodo: data,
    entradas: {
      vendas,
      recebimentosExtras,
      total: entradas
    },
    saidas: {
      despesasFixas,
      despesasVariaveis,
      compras,
      total: saidas
    },
    saldo,
    saldoAcumulado: saldo * (index + 1) * 0.8,
    variacao,
    insight: saldo > 0 
      ? `Fluxo positivo de R$ ${saldo.toFixed(2)}. Continue monitorando despesas variáveis.`
      : `Atenção! Fluxo negativo de R$ ${Math.abs(saldo).toFixed(2)}. Revise custos urgentemente.`
  };
});

// ============= DRE GERENCIAL =============
export const mockDRE: DREGerencial[] = meses.map((data, index) => {
  const receitaBruta = 95000 + Math.random() * 30000;
  const impostos = receitaBruta * 0.08;
  const receitaLiquida = receitaBruta - impostos;
  const cmv = receitaBruta * 0.32;
  const maoObraDireta = 18000 + Math.random() * 5000;
  const custosTotal = cmv + maoObraDireta;
  const lucroBruto = receitaLiquida - custosTotal;
  const despesasFixas = 35000 + Math.random() * 5000;
  const despesasVariaveis = 12000 + Math.random() * 4000;
  const despesasOperacionais = despesasFixas + despesasVariaveis;
  const lucroOperacional = lucroBruto - despesasOperacionais;
  const despesasFinanceiras = 2500 + Math.random() * 1000;
  const receitasFinanceiras = 500 + Math.random() * 500;
  const lucroLiquido = lucroOperacional - despesasFinanceiras + receitasFinanceiras;
  const margemLucro = (lucroLiquido / receitaLiquida) * 100;
  
  const variacao = index > 0 ? ((margemLucro - 12) / 12) * 100 : 0;

  return {
    id: `dre-${index}`,
    periodo: data,
    receitaBruta,
    impostos,
    receitaLiquida,
    custos: {
      cmv,
      maoObraDireta,
      total: custosTotal
    },
    lucroBruto,
    despesasOperacionais: {
      fixas: despesasFixas,
      variaveis: despesasVariaveis,
      total: despesasOperacionais
    },
    lucroOperacional,
    despesasFinanceiras,
    receitasFinanceiras,
    lucroLiquido,
    margemLucro,
    variacao,
    insight: margemLucro > 15 
      ? `Excelente margem de ${margemLucro.toFixed(1)}%! Seu negócio está saudável.`
      : margemLucro > 10
      ? `Margem de ${margemLucro.toFixed(1)}% está adequada. Busque otimizações no CMV.`
      : `Margem de ${margemLucro.toFixed(1)}% está baixa. Revise custos e precificação urgentemente.`
  };
});

// ============= PONTO DE EQUILÍBRIO =============
const simulacoesPE: SimulacaoPontoEquilibrio[] = [
  {
    cenario: 'Redução de 5% nos custos fixos',
    reducaoCustosFixos: 5,
    novoPontoEquilibrio: 68400,
    economia: 3600
  },
  {
    cenario: 'Redução de 10% nos custos fixos',
    reducaoCustosFixos: 10,
    novoPontoEquilibrio: 64800,
    economia: 7200
  },
  {
    cenario: 'Redução de 15% nos custos fixos',
    reducaoCustosFixos: 15,
    novoPontoEquilibrio: 61200,
    economia: 10800
  }
];

export const mockPontoEquilibrio: PontoEquilibrio[] = meses.map((data, index) => {
  const custosFixos = 36000 + Math.random() * 4000;
  const margemContribuicao = 52 + Math.random() * 8;
  const pontoEquilibrio = custosFixos / (margemContribuicao / 100);
  const faturamentoAtual = 95000 + Math.random() * 30000;
  const percentualAtingido = (faturamentoAtual / pontoEquilibrio) * 100;
  const variacao = index > 0 ? ((pontoEquilibrio - 72000) / 72000) * 100 : 0;

  return {
    id: `pe-${index}`,
    periodo: data,
    custosFixos,
    margemContribuicao,
    pontoEquilibrio,
    faturamentoAtual,
    percentualAtingido,
    diasParaAtingir: percentualAtingido < 100 ? Math.ceil((100 - percentualAtingido) / 3) : undefined,
    variacao,
    insight: percentualAtingido >= 100
      ? `Parabéns! Você atingiu ${percentualAtingido.toFixed(0)}% do ponto de equilíbrio.`
      : `Você está em ${percentualAtingido.toFixed(0)}% do ponto de equilíbrio. Faltam R$ ${(pontoEquilibrio - faturamentoAtual).toFixed(2)}.`,
    simulacoes: simulacoesPE
  };
});

// ============= MARGENS =============
export const mockMargemLucro: MargemLucro[] = meses.map((data, index) => {
  const lucroLiquido = 12000 + Math.random() * 8000;
  const receitaLiquida = 87000 + Math.random() * 25000;
  const margemPercentual = (lucroLiquido / receitaLiquida) * 100;
  const variacao = index > 0 ? ((margemPercentual - 13) / 13) * 100 : 0;

  return {
    id: `ml-${index}`,
    periodo: data,
    lucroLiquido,
    receitaLiquida,
    margemPercentual,
    variacao,
    insight: margemPercentual > 15
      ? `Margem excelente de ${margemPercentual.toFixed(1)}%!`
      : margemPercentual > 10
      ? `Margem saudável de ${margemPercentual.toFixed(1)}%. Continue otimizando.`
      : `Margem baixa de ${margemPercentual.toFixed(1)}%. Revise custos e preços.`,
    alertaBaixaMargem: margemPercentual < 10
  };
});

const produtosRentaveis: ProdutoRentabilidade[] = [
  {
    nome: 'Hambúrguer Artesanal',
    receita: 28,
    custoVariavel: 9.5,
    margemContribuicao: 18.5,
    margemPercentual: 66.1,
    ranking: 1,
    alerta: 'boa'
  },
  {
    nome: 'Pizza Margherita',
    receita: 45,
    custoVariavel: 12,
    margemContribuicao: 33,
    margemPercentual: 73.3,
    ranking: 2,
    alerta: 'boa'
  },
  {
    nome: 'Sushi Combo',
    receita: 68,
    custoVariavel: 28,
    margemContribuicao: 40,
    margemPercentual: 58.8,
    ranking: 3,
    alerta: 'media'
  },
  {
    nome: 'Salada Caesar',
    receita: 22,
    custoVariavel: 18,
    margemContribuicao: 4,
    margemPercentual: 18.2,
    ranking: 4,
    alerta: 'baixa'
  },
  {
    nome: 'Drink Especial',
    receita: 18,
    custoVariavel: 6,
    margemContribuicao: 12,
    margemPercentual: 66.7,
    ranking: 5,
    alerta: 'boa'
  }
];

export const mockMargemContribuicao: MargemContribuicao[] = meses.map((data, index) => {
  const receita = 95000 + Math.random() * 30000;
  const custosVariaveis = receita * 0.35;
  const margemValor = receita - custosVariaveis;
  const margemPercentual = (margemValor / receita) * 100;
  const variacao = index > 0 ? ((margemPercentual - 65) / 65) * 100 : 0;

  return {
    id: `mc-${index}`,
    periodo: data,
    receita,
    custosVariaveis,
    margemPercentual,
    margemValor,
    variacao,
    insight: margemPercentual > 60
      ? `Margem de contribuição excelente: ${margemPercentual.toFixed(1)}%`
      : `Margem de contribuição de ${margemPercentual.toFixed(1)}%. Revise custos variáveis.`,
    produtosMaisRentaveis: produtosRentaveis
  };
});

// ============= FATURAMENTO =============
export const mockFaturamento: Faturamento[] = meses.map((data, index) => {
  const vendasDelivery = 45000 + Math.random() * 15000;
  const vendasBalcao = 35000 + Math.random() * 12000;
  const vendasEventos = 15000 + Math.random() * 8000;
  const totalVendas = vendasDelivery + vendasBalcao + vendasEventos;
  const totalTransacoes = Math.floor(totalVendas / 45);
  const ticketMedio = totalVendas / totalTransacoes;
  const variacao = index > 0 ? ((totalVendas - 95000) / 95000) * 100 : 0;
  const projecao30Dias = totalVendas * 1.08;

  const evolucao: EvolucaoFaturamento[] = Array.from({ length: 30 }, (_, i) => ({
    data: new Date(data.getFullYear(), data.getMonth(), i + 1),
    valor: (totalVendas / 30) * (0.8 + Math.random() * 0.4),
    tipo: ['delivery', 'balcao', 'eventos'][Math.floor(Math.random() * 3)] as any
  }));

  return {
    id: `fat-${index}`,
    periodo: data,
    totalVendas,
    vendasDelivery,
    vendasBalcao,
    vendasEventos,
    ticketMedio,
    totalTransacoes,
    variacao,
    projecao30Dias,
    insight: variacao > 0
      ? `Faturamento cresceu ${variacao.toFixed(1)}%! Continue assim.`
      : `Faturamento caiu ${Math.abs(variacao).toFixed(1)}%. Revise estratégias de venda.`,
    evolucao
  };
});

// ============= DESPERDÍCIO =============
const categoriasDesperdicio: DesperdicioPorCategoria[] = [
  {
    categoria: 'carnes',
    pesoDescartado: 8.5,
    percentual: 35,
    custoEstimado: 425
  },
  {
    categoria: 'vegetais',
    pesoDescartado: 12.3,
    percentual: 28,
    custoEstimado: 246
  },
  {
    categoria: 'bebidas',
    pesoDescartado: 5.2,
    percentual: 15,
    custoEstimado: 156
  },
  {
    categoria: 'graos',
    pesoDescartado: 3.8,
    percentual: 12,
    custoEstimado: 76
  },
  {
    categoria: 'laticinios',
    pesoDescartado: 4.2,
    percentual: 10,
    custoEstimado: 168
  }
];

export const mockDesperdicio: Desperdicio[] = meses.map((data, index) => {
  const pesoTotalComprado = 850 + Math.random() * 150;
  const pesoDescartado = 25 + Math.random() * 15;
  const percentualDesperdicio = (pesoDescartado / pesoTotalComprado) * 100;
  const custoEstimado = pesoDescartado * 42;
  const variacao = index > 0 ? ((percentualDesperdicio - 3.5) / 3.5) * 100 : 0;
  const impactoCMV = percentualDesperdicio * 0.8;

  return {
    id: `desp-${index}`,
    periodo: data,
    pesoDescartado,
    pesoTotalComprado,
    percentualDesperdicio,
    custoEstimado,
    variacao,
    impactoCMV,
    insight: percentualDesperdicio < 2
      ? `Excelente controle! Desperdício de apenas ${percentualDesperdicio.toFixed(1)}%.`
      : percentualDesperdicio < 4
      ? `Desperdício de ${percentualDesperdicio.toFixed(1)}% está dentro da média.`
      : `Atenção! Desperdício de ${percentualDesperdicio.toFixed(1)}% está alto. Revise processos.`,
    alertas: percentualDesperdicio > 5 ? [{
      tipo: 'alto',
      mensagem: `Desperdício subiu ${Math.abs(variacao).toFixed(1)}% este mês`,
      sugestao: 'Implemente controle FIFO e revise porcionamento'
    }] : [],
    categorias: categoriasDesperdicio
  };
});

// ============= TURNOVER =============
const historicoTurnover: HistoricoTurnover[] = meses.slice(0, 4).map((data, index) => ({
  periodo: data,
  taxa: 28 + Math.random() * 12,
  desligamentos: 2 + Math.floor(Math.random() * 3),
  motivos: [
    { motivo: 'Salário', quantidade: 2, percentual: 40 },
    { motivo: 'Ambiente', quantidade: 1, percentual: 20 },
    { motivo: 'Carga horária', quantidade: 1, percentual: 20 },
    { motivo: 'Outros', quantidade: 1, percentual: 20 }
  ]
}));

export const mockTurnover: Turnover[] = meses.map((data, index) => {
  const totalFuncionarios = 12;
  const desligamentos = Math.floor(Math.random() * 4);
  const admissoes = Math.floor(Math.random() * 3);
  const taxaTurnover = (desligamentos / totalFuncionarios) * 100;
  const custoEstimadoSubstituicao = desligamentos * 3500;
  const variacao = index > 0 ? ((taxaTurnover - 25) / 25) * 100 : 0;
  const mediaMercado = 35;

  return {
    id: `turn-${index}`,
    periodo: data,
    totalFuncionarios,
    desligamentos,
    admissoes,
    taxaTurnover,
    custoEstimadoSubstituicao,
    variacao,
    mediaMercado,
    insight: taxaTurnover < mediaMercado
      ? `Turnover de ${taxaTurnover.toFixed(1)}% está abaixo da média do setor (${mediaMercado}%).`
      : `Turnover de ${taxaTurnover.toFixed(1)}% está acima da média. Revise plano de incentivos.`,
    historico: historicoTurnover
  };
});

// ============= FUNÇÕES DE ACESSO =============

export const getFluxoCaixa = (): FluxoCaixa[] => {
  return mockFluxoCaixa;
};

export const getDRE = (): DREGerencial[] => {
  return mockDRE;
};

export const getPontoEquilibrio = (): PontoEquilibrio[] => {
  return mockPontoEquilibrio;
};

export const getMargemLucro = (): MargemLucro[] => {
  return mockMargemLucro;
};

export const getMargemContribuicao = (): MargemContribuicao[] => {
  return mockMargemContribuicao;
};

export const getFaturamento = (): Faturamento[] => {
  return mockFaturamento;
};

export const getDesperdicio = (): Desperdicio[] => {
  return mockDesperdicio;
};

export const getTurnover = (): Turnover[] => {
  return mockTurnover;
};

// Função para obter último período de cada indicador
export const getUltimoIndicador = <T extends { periodo: Date }>(dados: T[]): T => {
  return dados[dados.length - 1];
};

// Função para calcular variação
export const calcularVariacao = (atual: number, anterior: number): number => {
  if (anterior === 0) return 0;
  return ((atual - anterior) / Math.abs(anterior)) * 100;
};

// Função para formatar moeda
export const formatarMoeda = (valor: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
};

// Função para formatar percentual
export const formatarPercentual = (valor: number): string => {
  return `${valor.toFixed(1)}%`;
};
