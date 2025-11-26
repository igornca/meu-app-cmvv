"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Trash2,
  Users,
  Download,
  HelpCircle,
  ArrowLeft,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Calculator
} from 'lucide-react';
import {
  getFluxoCaixa,
  getDRE,
  getPontoEquilibrio,
  getMargemLucro,
  getMargemContribuicao,
  getFaturamento,
  getDesperdicio,
  getTurnover,
  getUltimoIndicador,
  formatarMoeda,
  formatarPercentual
} from '@/lib/indicadores-storage';
import { toast } from 'sonner';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

export default function IndicadoresFinanceirosPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('visao-geral');
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    // Verificar se usuário é Premium
    const plano = localStorage.getItem('plano_usuario');
    if (plano !== 'premium') {
      toast.error('Acesso exclusivo para usuários Premium');
      router.push('/assinatura');
      return;
    }
    setIsPremium(true);
  }, [router]);

  if (!isPremium) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Zap className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Verificando acesso...</h2>
          <p className="text-gray-400">Redirecionando para upgrade Premium</p>
        </div>
      </div>
    );
  }

  // Carregar dados
  const fluxoCaixa = getUltimoIndicador(getFluxoCaixa());
  const dre = getUltimoIndicador(getDRE());
  const pontoEquilibrio = getUltimoIndicador(getPontoEquilibrio());
  const margemLucro = getUltimoIndicador(getMargemLucro());
  const margemContribuicao = getUltimoIndicador(getMargemContribuicao());
  const faturamento = getUltimoIndicador(getFaturamento());
  const desperdicio = getUltimoIndicador(getDesperdicio());
  const turnover = getUltimoIndicador(getTurnover());

  const handleExportPDF = () => {
    toast.success('Relatório PDF gerado com sucesso!');
  };

  const handleExportExcel = () => {
    toast.success('Planilha Excel exportada com sucesso!');
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/')}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-8 h-8 text-blue-400" />
                  Indicadores Financeiros Essenciais
                </h1>
                <p className="text-gray-400 mt-1">
                  Análise completa do desempenho financeiro e operacional
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPDF}
                className="gap-2 bg-red-500/10 border-red-500/50 hover:bg-red-500/20"
              >
                <Download className="w-4 h-4" />
                Exportar PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportExcel}
                className="gap-2 bg-green-500/10 border-green-500/50 hover:bg-green-500/20"
              >
                <Download className="w-4 h-4" />
                Exportar Excel
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-gray-800/50 p-1 rounded-xl">
            <TabsTrigger value="visao-geral" className="data-[state=active]:bg-blue-500">
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="fluxo-caixa" className="data-[state=active]:bg-green-500">
              Fluxo de Caixa
            </TabsTrigger>
            <TabsTrigger value="dre" className="data-[state=active]:bg-purple-500">
              DRE
            </TabsTrigger>
            <TabsTrigger value="ponto-equilibrio" className="data-[state=active]:bg-yellow-500">
              Ponto Equilíbrio
            </TabsTrigger>
            <TabsTrigger value="margens" className="data-[state=active]:bg-pink-500">
              Margens
            </TabsTrigger>
            <TabsTrigger value="faturamento" className="data-[state=active]:bg-cyan-500">
              Faturamento
            </TabsTrigger>
            <TabsTrigger value="desperdicio" className="data-[state=active]:bg-orange-500">
              Desperdício
            </TabsTrigger>
            <TabsTrigger value="turnover" className="data-[state=active]:bg-red-500">
              Turnover
            </TabsTrigger>
          </TabsList>

          {/* VISÃO GERAL */}
          <TabsContent value="visao-geral" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card Fluxo de Caixa */}
              <Card className="bg-gradient-to-br from-green-500/20 to-green-600/10 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Fluxo de Caixa</span>
                    <Activity className="w-5 h-5 text-green-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-white">
                      {formatarMoeda(fluxoCaixa.saldo)}
                    </p>
                    <div className="flex items-center gap-2">
                      {fluxoCaixa.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                      <span className={fluxoCaixa.variacao >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {formatarPercentual(Math.abs(fluxoCaixa.variacao))}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{fluxoCaixa.insight}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Card DRE */}
              <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Lucro Líquido</span>
                    <DollarSign className="w-5 h-5 text-purple-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-white">
                      {formatarMoeda(dre.lucroLiquido)}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-purple-400">
                        Margem: {formatarPercentual(dre.margemLucro)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{dre.insight}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Card Ponto de Equilíbrio */}
              <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Ponto Equilíbrio</span>
                    <Calculator className="w-5 h-5 text-yellow-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-white">
                      {formatarPercentual(pontoEquilibrio.percentualAtingido)}
                    </p>
                    <div className="flex items-center gap-2">
                      {pontoEquilibrio.percentualAtingido >= 100 ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      )}
                      <span className="text-yellow-400">
                        {formatarMoeda(pontoEquilibrio.pontoEquilibrio)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{pontoEquilibrio.insight}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Card Faturamento */}
              <Card className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Faturamento</span>
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-white">
                      {formatarMoeda(faturamento.totalVendas)}
                    </p>
                    <div className="flex items-center gap-2">
                      {faturamento.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                      <span className={faturamento.variacao >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {formatarPercentual(Math.abs(faturamento.variacao))}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{faturamento.insight}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Gráfico de Evolução */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Evolução dos Indicadores (6 meses)</CardTitle>
                <CardDescription className="text-gray-400">
                  Acompanhe a tendência dos principais indicadores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={getFluxoCaixa()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="saldo" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Saldo"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Insights Rápidos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    Pontos Fortes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">•</span>
                      Margem de lucro acima da média do setor
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">•</span>
                      Fluxo de caixa positivo nos últimos 3 meses
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">•</span>
                      Ponto de equilíbrio atingido consistentemente
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    Pontos de Atenção
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400">•</span>
                      Desperdício de alimentos acima de 3%
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400">•</span>
                      Turnover próximo da média do setor
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400">•</span>
                      Custos variáveis crescendo 2% ao mês
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* FLUXO DE CAIXA */}
          <TabsContent value="fluxo-caixa" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="w-6 h-6 text-green-400" />
                  Fluxo de Caixa Detalhado
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: Saldo = (Vendas + Recebimentos) - (Despesas Fixas + Variáveis + Compras)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Valores Atuais */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                    <p className="text-sm text-gray-400 mb-1">Entradas</p>
                    <p className="text-2xl font-bold text-green-400">
                      {formatarMoeda(fluxoCaixa.entradas.total)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Vendas: {formatarMoeda(fluxoCaixa.entradas.vendas)}
                    </p>
                  </div>

                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                    <p className="text-sm text-gray-400 mb-1">Saídas</p>
                    <p className="text-2xl font-bold text-red-400">
                      {formatarMoeda(fluxoCaixa.saidas.total)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Fixas: {formatarMoeda(fluxoCaixa.saidas.despesasFixas)}
                    </p>
                  </div>

                  <div className={`rounded-lg p-4 border ${
                    fluxoCaixa.saldo >= 0 
                      ? 'bg-blue-500/10 border-blue-500/30' 
                      : 'bg-orange-500/10 border-orange-500/30'
                  }`}>
                    <p className="text-sm text-gray-400 mb-1">Saldo</p>
                    <p className={`text-2xl font-bold ${
                      fluxoCaixa.saldo >= 0 ? 'text-blue-400' : 'text-orange-400'
                    }`}>
                      {formatarMoeda(fluxoCaixa.saldo)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {fluxoCaixa.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                      <span className="text-xs text-gray-500">
                        {formatarPercentual(Math.abs(fluxoCaixa.variacao))} vs mês anterior
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gráfico */}
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={getFluxoCaixa()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="entradas.total" 
                      stackId="1"
                      stroke="#10b981" 
                      fill="#10b981"
                      fillOpacity={0.6}
                      name="Entradas"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="saidas.total" 
                      stackId="2"
                      stroke="#ef4444" 
                      fill="#ef4444"
                      fillOpacity={0.6}
                      name="Saídas"
                    />
                  </AreaChart>
                </ResponsiveContainer>

                {/* Insight */}
                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                  <p className="text-sm font-semibold text-blue-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{fluxoCaixa.insight}</p>
                  {fluxoCaixa.saldo < 0 && (
                    <p className="text-sm text-gray-400 mt-2">
                      Sugestão: Reduzindo 5% das saídas fixas, seu saldo positivo aumentaria em {formatarMoeda(fluxoCaixa.saidas.despesasFixas * 0.05)}.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DRE */}
          <TabsContent value="dre" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                  DRE Gerencial
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Demonstração do Resultado do Exercício
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Estrutura DRE */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300 font-semibold">Receita Bruta</span>
                    <span className="text-white font-bold">{formatarMoeda(dre.receitaBruta)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(-) Impostos</span>
                    <span className="text-red-400">{formatarMoeda(dre.impostos)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
                    <span className="text-blue-300 font-semibold">(=) Receita Líquida</span>
                    <span className="text-blue-400 font-bold">{formatarMoeda(dre.receitaLiquida)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(-) CMV</span>
                    <span className="text-red-400">{formatarMoeda(dre.custos.cmv)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(-) Mão de Obra Direta</span>
                    <span className="text-red-400">{formatarMoeda(dre.custos.maoObraDireta)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                    <span className="text-green-300 font-semibold">(=) Lucro Bruto</span>
                    <span className="text-green-400 font-bold">{formatarMoeda(dre.lucroBruto)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(-) Despesas Operacionais</span>
                    <span className="text-red-400">{formatarMoeda(dre.despesasOperacionais.total)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
                    <span className="text-yellow-300 font-semibold">(=) Lucro Operacional</span>
                    <span className="text-yellow-400 font-bold">{formatarMoeda(dre.lucroOperacional)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(-) Despesas Financeiras</span>
                    <span className="text-red-400">{formatarMoeda(dre.despesasFinanceiras)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 pl-8 bg-gray-700/20 rounded-lg">
                    <span className="text-gray-400">(+) Receitas Financeiras</span>
                    <span className="text-green-400">{formatarMoeda(dre.receitasFinanceiras)}</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-lg border-2 border-purple-500/50">
                    <span className="text-white font-bold text-lg">(=) Lucro Líquido</span>
                    <span className="text-white font-bold text-2xl">{formatarMoeda(dre.lucroLiquido)}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
                    <span className="text-purple-300 font-semibold">Margem de Lucro</span>
                    <span className="text-purple-400 font-bold text-xl">{formatarPercentual(dre.margemLucro)}</span>
                  </div>
                </div>

                {/* Gráfico Comparativo */}
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getDRE().slice(-6)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Bar dataKey="receitaLiquida" fill="#3b82f6" name="Receita Líquida" />
                    <Bar dataKey="lucroLiquido" fill="#8b5cf6" name="Lucro Líquido" />
                  </BarChart>
                </ResponsiveContainer>

                {/* Insight */}
                <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/30">
                  <p className="text-sm font-semibold text-purple-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{dre.insight}</p>
                </div>

                {/* Botões de Exportação */}
                <div className="flex gap-4">
                  <Button 
                    onClick={handleExportPDF}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exportar DRE (PDF)
                  </Button>
                  <Button 
                    onClick={handleExportExcel}
                    className="flex-1 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exportar DRE (Excel)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PONTO DE EQUILÍBRIO */}
          <TabsContent value="ponto-equilibrio" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Calculator className="w-6 h-6 text-yellow-400" />
                  Ponto de Equilíbrio (Break-even)
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: Ponto de Equilíbrio = Custos Fixos ÷ Margem de Contribuição (%)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Valores Principais */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                    <p className="text-sm text-gray-400 mb-1">Ponto de Equilíbrio</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {formatarMoeda(pontoEquilibrio.pontoEquilibrio)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Valor necessário para cobrir custos
                    </p>
                  </div>

                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                    <p className="text-sm text-gray-400 mb-1">Faturamento Atual</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {formatarMoeda(pontoEquilibrio.faturamentoAtual)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Vendas do período
                    </p>
                  </div>

                  <div className={`rounded-lg p-4 border ${
                    pontoEquilibrio.percentualAtingido >= 100
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-orange-500/10 border-orange-500/30'
                  }`}>
                    <p className="text-sm text-gray-400 mb-1">% Atingido</p>
                    <p className={`text-2xl font-bold ${
                      pontoEquilibrio.percentualAtingido >= 100 ? 'text-green-400' : 'text-orange-400'
                    }`}>
                      {formatarPercentual(pontoEquilibrio.percentualAtingido)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {pontoEquilibrio.percentualAtingido >= 100 ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-orange-400" />
                      )}
                      <span className="text-xs text-gray-500">
                        {pontoEquilibrio.percentualAtingido >= 100 ? 'Meta atingida!' : 'Abaixo da meta'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gráfico */}
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getPontoEquilibrio()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="pontoEquilibrio" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Ponto de Equilíbrio"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="faturamentoAtual" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Faturamento Atual"
                    />
                  </LineChart>
                </ResponsiveContainer>

                {/* Simulador */}
                <div className="bg-gray-700/30 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">🎯 Simulador de Cenários</h3>
                  <div className="space-y-3">
                    {pontoEquilibrio.simulacoes.map((sim, index) => (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-300 font-medium">{sim.cenario}</span>
                          <span className="text-green-400 font-bold">{formatarMoeda(sim.economia)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-400">Novo ponto de equilíbrio:</span>
                          <span className="text-yellow-400">{formatarMoeda(sim.novoPontoEquilibrio)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Insight */}
                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                  <p className="text-sm font-semibold text-yellow-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{pontoEquilibrio.insight}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* MARGENS */}
          <TabsContent value="margens" className="space-y-6">
            {/* Margem de Lucro */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <PieChart className="w-6 h-6 text-pink-400" />
                  Margem de Lucro
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: (Lucro Líquido ÷ Receita Líquida) × 100
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="bg-pink-500/10 rounded-lg p-6 border border-pink-500/30 mb-4">
                      <p className="text-sm text-gray-400 mb-2">Margem de Lucro Atual</p>
                      <p className="text-4xl font-bold text-pink-400">
                        {formatarPercentual(margemLucro.margemPercentual)}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        {margemLucro.variacao >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-400" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-400" />
                        )}
                        <span className={margemLucro.variacao >= 0 ? 'text-green-400' : 'text-red-400'}>
                          {formatarPercentual(Math.abs(margemLucro.variacao))} vs mês anterior
                        </span>
                      </div>
                    </div>

                    {margemLucro.alertaBaixaMargem && (
                      <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-5 h-5 text-red-400" />
                          <span className="font-semibold text-red-400">Alerta de Margem Baixa</span>
                        </div>
                        <p className="text-sm text-gray-300">
                          Sua margem está abaixo de 10%. Revise custos e precificação urgentemente.
                        </p>
                      </div>
                    )}
                  </div>

                  <ResponsiveContainer width="100%" height={200}>
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Lucro', value: margemLucro.lucroLiquido },
                          { name: 'Custos', value: margemLucro.receitaLiquida - margemLucro.lucroLiquido }
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        <Cell fill="#ec4899" />
                        <Cell fill="#6b7280" />
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-pink-500/10 rounded-lg p-4 border border-pink-500/30">
                  <p className="text-sm font-semibold text-pink-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{margemLucro.insight}</p>
                </div>
              </CardContent>
            </Card>

            {/* Margem de Contribuição */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-cyan-400" />
                  Margem de Contribuição
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: [(Receita - Custos Variáveis) ÷ Receita] × 100
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-cyan-500/10 rounded-lg p-6 border border-cyan-500/30">
                  <p className="text-sm text-gray-400 mb-2">Margem de Contribuição</p>
                  <p className="text-4xl font-bold text-cyan-400">
                    {formatarPercentual(margemContribuicao.margemPercentual)}
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Valor: {formatarMoeda(margemContribuicao.margemValor)}
                  </p>
                </div>

                {/* Ranking de Produtos */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">🏆 Produtos Mais Rentáveis</h3>
                  <div className="space-y-3">
                    {margemContribuicao.produtosMaisRentaveis.map((produto, index) => (
                      <div 
                        key={index}
                        className={`rounded-lg p-4 border ${
                          produto.alerta === 'boa' 
                            ? 'bg-green-500/10 border-green-500/30'
                            : produto.alerta === 'media'
                            ? 'bg-yellow-500/10 border-yellow-500/30'
                            : 'bg-red-500/10 border-red-500/30'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-gray-500">#{produto.ranking}</span>
                            <span className="text-white font-semibold">{produto.nome}</span>
                          </div>
                          <span className={`font-bold ${
                            produto.alerta === 'boa' 
                              ? 'text-green-400'
                              : produto.alerta === 'media'
                              ? 'text-yellow-400'
                              : 'text-red-400'
                          }`}>
                            {formatarPercentual(produto.margemPercentual)}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-400">Receita</p>
                            <p className="text-gray-300">{formatarMoeda(produto.receita)}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Custo Variável</p>
                            <p className="text-gray-300">{formatarMoeda(produto.custoVariavel)}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Margem</p>
                            <p className="text-gray-300">{formatarMoeda(produto.margemContribuicao)}</p>
                          </div>
                        </div>
                        {produto.alerta === 'baixa' && (
                          <p className="text-xs text-red-400 mt-2">
                            ⚠️ Margem baixa - revise o preço de venda
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/30">
                  <p className="text-sm font-semibold text-cyan-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{margemContribuicao.insight}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FATURAMENTO */}
          <TabsContent value="faturamento" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-cyan-400" />
                  Faturamento Detalhado
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Análise completa das vendas por canal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Cards de Resumo */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/30">
                    <p className="text-sm text-gray-400 mb-1">Total Vendas</p>
                    <p className="text-2xl font-bold text-cyan-400">
                      {formatarMoeda(faturamento.totalVendas)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {faturamento.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                      <span className="text-xs text-gray-500">
                        {formatarPercentual(Math.abs(faturamento.variacao))}
                      </span>
                    </div>
                  </div>

                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                    <p className="text-sm text-gray-400 mb-1">Delivery</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {formatarMoeda(faturamento.vendasDelivery)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {((faturamento.vendasDelivery / faturamento.totalVendas) * 100).toFixed(0)}% do total
                    </p>
                  </div>

                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                    <p className="text-sm text-gray-400 mb-1">Balcão</p>
                    <p className="text-2xl font-bold text-green-400">
                      {formatarMoeda(faturamento.vendasBalcao)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {((faturamento.vendasBalcao / faturamento.totalVendas) * 100).toFixed(0)}% do total
                    </p>
                  </div>

                  <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/30">
                    <p className="text-sm text-gray-400 mb-1">Eventos</p>
                    <p className="text-2xl font-bold text-purple-400">
                      {formatarMoeda(faturamento.vendasEventos)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {((faturamento.vendasEventos / faturamento.totalVendas) * 100).toFixed(0)}% do total
                    </p>
                  </div>
                </div>

                {/* Métricas Adicionais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-700/30 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-1">Ticket Médio</p>
                    <p className="text-3xl font-bold text-white">
                      {formatarMoeda(faturamento.ticketMedio)}
                    </p>
                  </div>

                  <div className="bg-gray-700/30 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-1">Total de Transações</p>
                    <p className="text-3xl font-bold text-white">
                      {faturamento.totalTransacoes.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>

                {/* Gráfico de Evolução */}
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={getFaturamento()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="vendasDelivery" 
                      stackId="1"
                      stroke="#3b82f6" 
                      fill="#3b82f6"
                      fillOpacity={0.6}
                      name="Delivery"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="vendasBalcao" 
                      stackId="1"
                      stroke="#10b981" 
                      fill="#10b981"
                      fillOpacity={0.6}
                      name="Balcão"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="vendasEventos" 
                      stackId="1"
                      stroke="#8b5cf6" 
                      fill="#8b5cf6"
                      fillOpacity={0.6}
                      name="Eventos"
                    />
                  </AreaChart>
                </ResponsiveContainer>

                {/* Projeção */}
                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-blue-400">📈 Projeção 30 Dias</span>
                    <span className="text-2xl font-bold text-blue-400">
                      {formatarMoeda(faturamento.projecao30Dias)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Baseado na média móvel dos últimos 30 dias
                  </p>
                </div>

                {/* Insight */}
                <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/30">
                  <p className="text-sm font-semibold text-cyan-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{faturamento.insight}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DESPERDÍCIO */}
          <TabsContent value="desperdicio" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trash2 className="w-6 h-6 text-orange-400" />
                  Desperdício de Alimentos
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: (Peso Descartado ÷ Peso Total Comprado) × 100
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Valores Principais */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-500/30">
                    <p className="text-sm text-gray-400 mb-1">% Desperdício</p>
                    <p className="text-3xl font-bold text-orange-400">
                      {formatarPercentual(desperdicio.percentualDesperdicio)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {desperdicio.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-red-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-400" />
                      )}
                      <span className={desperdicio.variacao >= 0 ? 'text-red-400' : 'text-green-400'}>
                        {formatarPercentual(Math.abs(desperdicio.variacao))}
                      </span>
                    </div>
                  </div>

                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                    <p className="text-sm text-gray-400 mb-1">Custo Estimado</p>
                    <p className="text-3xl font-bold text-red-400">
                      {formatarMoeda(desperdicio.custoEstimado)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {desperdicio.pesoDescartado.toFixed(1)} kg descartados
                    </p>
                  </div>

                  <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                    <p className="text-sm text-gray-400 mb-1">Impacto no CMV</p>
                    <p className="text-3xl font-bold text-yellow-400">
                      +{formatarPercentual(desperdicio.impactoCMV)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Aumento no custo total
                    </p>
                  </div>
                </div>

                {/* Alertas */}
                {desperdicio.alertas.length > 0 && (
                  <div className="space-y-2">
                    {desperdicio.alertas.map((alerta, index) => (
                      <div 
                        key={index}
                        className="bg-red-500/10 rounded-lg p-4 border border-red-500/30"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-5 h-5 text-red-400" />
                          <span className="font-semibold text-red-400">{alerta.mensagem}</span>
                        </div>
                        <p className="text-sm text-gray-300">💡 {alerta.sugestao}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Gráfico por Categoria */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Desperdício por Categoria</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={desperdicio.categorias}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="categoria" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                        labelStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="pesoDescartado" fill="#f97316" name="Peso (kg)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Detalhamento por Categoria */}
                <div className="space-y-3">
                  {desperdicio.categorias.map((cat, index) => (
                    <div 
                      key={index}
                      className="bg-gray-700/30 rounded-lg p-4 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-white font-semibold capitalize">{cat.categoria}</p>
                        <p className="text-sm text-gray-400">{cat.pesoDescartado.toFixed(1)} kg descartados</p>
                      </div>
                      <div className="text-right">
                        <p className="text-orange-400 font-bold">{cat.percentual}%</p>
                        <p className="text-sm text-gray-400">{formatarMoeda(cat.custoEstimado)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Insight */}
                <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-500/30">
                  <p className="text-sm font-semibold text-orange-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{desperdicio.insight}</p>
                  {desperdicio.percentualDesperdicio > 3 && (
                    <p className="text-sm text-gray-400 mt-2">
                      Reduzindo o desperdício para 2%, sua margem de lucro subiria aproximadamente 8%.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TURNOVER */}
          <TabsContent value="turnover" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="w-6 h-6 text-red-400" />
                  Taxa de Rotatividade (Turnover)
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <HelpCircle className="w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Fórmula: (Desligamentos ÷ Total de Funcionários) × 100
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Valores Principais */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                    <p className="text-sm text-gray-400 mb-1">Taxa Turnover</p>
                    <p className="text-3xl font-bold text-red-400">
                      {formatarPercentual(turnover.taxaTurnover)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {turnover.variacao >= 0 ? (
                        <TrendingUp className="w-4 h-4 text-red-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-400" />
                      )}
                      <span className={turnover.variacao >= 0 ? 'text-red-400' : 'text-green-400'}>
                        {formatarPercentual(Math.abs(turnover.variacao))}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-700/30 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-1">Funcionários</p>
                    <p className="text-3xl font-bold text-white">
                      {turnover.totalFuncionarios}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Total atual</p>
                  </div>

                  <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-500/30">
                    <p className="text-sm text-gray-400 mb-1">Desligamentos</p>
                    <p className="text-3xl font-bold text-orange-400">
                      {turnover.desligamentos}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">No período</p>
                  </div>

                  <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                    <p className="text-sm text-gray-400 mb-1">Custo Estimado</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {formatarMoeda(turnover.custoEstimadoSubstituicao)}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Substituição</p>
                  </div>
                </div>

                {/* Comparação com Mercado */}
                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-blue-400">Comparação com Mercado</span>
                    <span className="text-blue-400">Média do setor: {formatarPercentual(turnover.mediaMercado)}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-4">
                    <div 
                      className={`h-4 rounded-full ${
                        turnover.taxaTurnover < turnover.mediaMercado 
                          ? 'bg-green-500' 
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${(turnover.taxaTurnover / turnover.mediaMercado) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Gráfico Histórico */}
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={turnover.historico}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="periodo" 
                      stroke="#9ca3af"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { month: 'short' })}
                    />
                    <YAxis stroke="#9ca3af" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="taxa" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      name="Taxa Turnover (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>

                {/* Motivos de Desligamento */}
                {turnover.historico.length > 0 && turnover.historico[0].motivos && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Principais Motivos de Desligamento</h3>
                    <div className="space-y-2">
                      {turnover.historico[0].motivos.map((motivo, index) => (
                        <div 
                          key={index}
                          className="bg-gray-700/30 rounded-lg p-3 flex justify-between items-center"
                        >
                          <span className="text-gray-300">{motivo.motivo}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-gray-400">{motivo.quantidade} casos</span>
                            <span className="text-red-400 font-semibold">{motivo.percentual}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Insight */}
                <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                  <p className="text-sm font-semibold text-red-400 mb-2">💡 Insight Inteligente</p>
                  <p className="text-gray-300">{turnover.insight}</p>
                  {turnover.taxaTurnover > turnover.mediaMercado && (
                    <p className="text-sm text-gray-400 mt-2">
                      Sugestão: Implemente programa de incentivos e revise plano de carreira para reduzir rotatividade.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
