// Cálculos de CMV

import { Ingrediente, Receita, CalculoCMV, CustoFixo } from './types';

export const calcularCustoUnitario = (ingrediente: Ingrediente): number => {
  return ingrediente.precoCompra / ingrediente.quantidadeComprada;
};

export const calcularCMV = (
  receita: Receita,
  ingredientes: Ingrediente[],
  custosFixos: CustoFixo[] = []
): CalculoCMV => {
  let cmvTotal = 0;
  const detalhesIngredientes = [];

  // Calcular custo dos ingredientes
  for (const ingReceita of receita.ingredientes) {
    const ingrediente = ingredientes.find(i => i.id === ingReceita.ingredienteId);
    if (!ingrediente) continue;

    const custoUnitario = calcularCustoUnitario(ingrediente);
    const custoTotal = custoUnitario * ingReceita.quantidade;
    cmvTotal += custoTotal;

    detalhesIngredientes.push({
      nome: ingrediente.nome,
      quantidade: ingReceita.quantidade,
      unidade: ingrediente.unidadeMedida,
      custoUnitario,
      custoTotal,
    });
  }

  // Adicionar custos fixos por prato
  const custoFixoPorPrato = custosFixos
    .filter(c => c.tipo === 'por-prato')
    .reduce((acc, c) => acc + c.valor, 0);
  
  cmvTotal += custoFixoPorPrato;

  const cmvPorPorcao = cmvTotal / receita.rendimento;

  // Calcular margens e preços sugeridos
  const calcularPreco = (cmv: number, margem: number) => cmv / (1 - margem);

  const margens = {
    margem30: 0.30,
    margem40: 0.40,
    margem50: 0.50,
  };

  const precosSugeridos = {
    margem30: calcularPreco(cmvPorPorcao, margens.margem30),
    margem40: calcularPreco(cmvPorPorcao, margens.margem40),
    margem50: calcularPreco(cmvPorPorcao, margens.margem50),
  };

  return {
    cmvTotal,
    cmvPorPorcao,
    margens,
    precosSugeridos,
    detalhesIngredientes,
  };
};

export const verificarAlertaCMV = (cmv: number, precoVenda: number): boolean => {
  const percentualCMV = (cmv / precoVenda) * 100;
  return percentualCMV > 35;
};

export const formatarMoeda = (valor: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
};

export const formatarPercentual = (valor: number): string => {
  return `${(valor * 100).toFixed(0)}%`;
};
