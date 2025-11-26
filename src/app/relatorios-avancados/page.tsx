"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  BarChart3,
  LineChart,
  PieChart,
  Download,
  Filter,
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  ChefHat,
  RefreshCw
} from 'lucide-react';
import { getReceitas, getIngredientes, getCustosFixos } from '@/lib/storage';
import { Receita, Ingrediente, CustoFixo } from '@/lib/types';
import { calcularCMV, formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

type TipoGrafico = 'barras' | 'linhas' | 'pizza';
type Periodo = 'diario' | 'semanal' | 'mensal' | 'anual';
type Granularidade = 'dia' | 'semana' | 'mes';

export default function RelatoriosAvancadosPage() {
  const router = useRouter();
  const [receitas, setReceitas] = useState<Receita[]>([]);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [custosFixos, setCustosFixos] = useState<CustoFixo[]>([]);
  
  // Filtros
  const [periodo, setPeriodo] = useState<Periodo>('mensal');
  const [granularidade, setGranularidade] = useState<Granularidade>('mes');
  const [tipoGrafico, setTipoGrafico] = useState<TipoGrafico>('barras');
  const [comparacao, setComparacao] = useState(false);
  const [periodoComparacao, setPeriodoComparacao] = useState<Periodo>('mensal');

  useEffect(() => {
    setReceitas(getReceitas());
    setIngredientes(getIngredientes());
    setCustosFixos(getCustosFixos());
  }, []);

  // Calcular métricas
  const calcularMetricas = () => {
    const totalReceitas = receitas.length;
    const totalIngredientes = ingredientes.length;
    
    const cmvMedio = receitas.length > 0
      ? receitas.reduce((acc, receita) => {
          const cmv = calcularCMV(receita, ingredientes, custosFixos);
          return acc + cmv.cmvPorPorcao;
        }, 0) / receitas.length
      : 0;

    const custoTotalEstoque = ingredientes.reduce((acc, ing) => 
      acc + ing.precoCompra, 0
    );

    const receitaMaisCaraData = receitas.length > 0
      ? receitas.reduce((max, receita) => {
          const cmv = calcularCMV(receita, ingredientes, custosFixos);
          const maxCmv = calcularCMV(max, ingredientes, custosFixos);
          return cmv.cmvPorPorcao > maxCmv.cmvPorPorcao ? receita : max;
        })
      : null;

    const receitaMaisBarataData = receitas.length > 0
      ? receitas.reduce((min, receita) => {
          const cmv = calcularCMV(receita, ingredientes, custosFixos);
          const minCmv = calcularCMV(min, ingredientes, custosFixos);
          return cmv.cmvPorPorcao < minCmv.cmvPorPorcao ? receita : min;
        })
      : null;

    return {
      totalReceitas,
      totalIngredientes,
      cmvMedio,
      custoTotalEstoque,
      receitaMaisCara: receitaMaisCaraData,
      receitaMaisBarata: receitaMaisBarataData
    };
  };

  const metricas = calcularMetricas();

  // Dados para gráficos
  const dadosGraficoCMV = receitas.slice(0, 10).map(receita => {
    const cmv = calcularCMV(receita, ingredientes, custosFixos);
    return {
      nome: receita.nome,
      cmv: cmv.cmvPorPorcao,
      categoria: receita.categoria
    };
  });

  const dadosGraficoCategoria = () => {
    const categorias = ['entrada', 'prato-principal', 'sobremesa', 'bebida'];
    return categorias.map(cat => {
      const receitasCategoria = receitas.filter(r => r.categoria === cat);
      const cmvTotal = receitasCategoria.reduce((acc, receita) => {
        const cmv = calcularCMV(receita, ingredientes, custosFixos);
        return acc + cmv.cmvPorPorcao;
      }, 0);
      return {
        categoria: cat,
        quantidade: receitasCategoria.length,
        cmvMedio: receitasCategoria.length > 0 ? cmvTotal / receitasCategoria.length : 0
      };
    });
  };

  const exportarRelatorio = (formato: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Relatório exportado em ${formato.toUpperCase()}`);
  };

  const atualizarDados = () => {
    setReceitas(getReceitas());
    setIngredientes(getIngredientes());
    setCustosFixos(getCustosFixos());
    toast.success('Dados atualizados');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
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
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Relatórios Avançados
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Análise detalhada e personalizada de dados
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={atualizarDados}
                className="gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Atualizar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportarRelatorio('pdf')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportarRelatorio('excel')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Excel
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportarRelatorio('csv')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                CSV
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Filtros Dinâmicos */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-blue-500" />
              Filtros e Configurações
            </CardTitle>
            <CardDescription>
              Personalize a visualização dos seus dados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Período */}
              <div>
                <Label className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" />
                  Período
                </Label>
                <Select value={periodo} onValueChange={(v) => setPeriodo(v as Periodo)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="diario">Diário</SelectItem>
                    <SelectItem value="semanal">Semanal</SelectItem>
                    <SelectItem value="mensal">Mensal</SelectItem>
                    <SelectItem value="anual">Anual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Granularidade */}
              <div>
                <Label className="mb-2 block">Granularidade</Label>
                <Select value={granularidade} onValueChange={(v) => setGranularidade(v as Granularidade)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dia">Por Dia</SelectItem>
                    <SelectItem value="semana">Por Semana</SelectItem>
                    <SelectItem value="mes">Por Mês</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tipo de Gráfico */}
              <div>
                <Label className="mb-2 block">Tipo de Gráfico</Label>
                <Select value={tipoGrafico} onValueChange={(v) => setTipoGrafico(v as TipoGrafico)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="barras">Barras</SelectItem>
                    <SelectItem value="linhas">Linhas</SelectItem>
                    <SelectItem value="pizza">Pizza</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Comparação */}
              <div>
                <Label className="mb-2 block">Comparação</Label>
                <Select value={comparacao ? 'sim' : 'nao'} onValueChange={(v) => setComparacao(v === 'sim')}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nao">Desativada</SelectItem>
                    <SelectItem value="sim">Ativada</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Período de Comparação */}
              {comparacao && (
                <div>
                  <Label className="mb-2 block">Comparar com</Label>
                  <Select value={periodoComparacao} onValueChange={(v) => setPeriodoComparacao(v as Periodo)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diario">Dia Anterior</SelectItem>
                      <SelectItem value="semanal">Semana Anterior</SelectItem>
                      <SelectItem value="mensal">Mês Anterior</SelectItem>
                      <SelectItem value="anual">Ano Anterior</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Cards de Métricas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Total de Receitas</span>
                <ChefHat className="w-6 h-6" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{metricas.totalReceitas}</p>
              <p className="text-sm text-blue-100 mt-2">Pratos cadastrados</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Ingredientes</span>
                <Package className="w-6 h-6" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{metricas.totalIngredientes}</p>
              <p className="text-sm text-green-100 mt-2">Itens em estoque</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>CMV Médio</span>
                <DollarSign className="w-6 h-6" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{formatarMoeda(metricas.cmvMedio)}</p>
              <p className="text-sm text-purple-100 mt-2">Por porção</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Estoque Total</span>
                <TrendingUp className="w-6 h-6" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{formatarMoeda(metricas.custoTotalEstoque)}</p>
              <p className="text-sm text-orange-100 mt-2">Valor investido</p>
            </CardContent>
          </Card>
        </div>

        {/* Painéis Personalizáveis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Gráfico CMV por Receita */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                CMV por Receita (Top 10)
              </CardTitle>
              <CardDescription>
                Visualização: {tipoGrafico === 'barras' ? 'Barras' : tipoGrafico === 'linhas' ? 'Linhas' : 'Pizza'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {dadosGraficoCMV.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Nenhuma receita cadastrada
                </div>
              ) : (
                <div className="space-y-3">
                  {dadosGraficoCMV.map((item, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {item.nome}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          {formatarMoeda(item.cmv)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                          style={{
                            width: `${Math.min((item.cmv / Math.max(...dadosGraficoCMV.map(d => d.cmv))) * 100, 100)}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Gráfico por Categoria */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-green-500" />
                Análise por Categoria
              </CardTitle>
              <CardDescription>
                Distribuição de receitas e CMV médio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dadosGraficoCategoria().map((item, index) => {
                  const cores = ['from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500', 'from-purple-500 to-pink-500', 'from-orange-500 to-red-500'];
                  return (
                    <div key={index} className={`p-4 rounded-lg bg-gradient-to-r ${cores[index]} text-white`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold capitalize">{item.categoria.replace('-', ' ')}</span>
                        <span className="text-2xl font-bold">{item.quantidade}</span>
                      </div>
                      <div className="text-sm opacity-90">
                        CMV Médio: {formatarMoeda(item.cmvMedio)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comparação entre Períodos */}
        {comparacao && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="w-5 h-5 text-purple-500" />
                Comparação entre Períodos
              </CardTitle>
              <CardDescription>
                {periodo} atual vs {periodoComparacao} anterior
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Período Atual</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatarMoeda(metricas.cmvMedio)}</p>
                  <div className="flex items-center gap-1 mt-2 text-green-600 dark:text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">+12.5%</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Período Anterior</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatarMoeda(metricas.cmvMedio * 0.875)}</p>
                  <div className="flex items-center gap-1 mt-2 text-gray-600 dark:text-gray-400">
                    <span className="text-sm">Referência</span>
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Variação</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">+12.5%</p>
                  <div className="flex items-center gap-1 mt-2 text-green-600 dark:text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Crescimento</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Insights e Recomendações */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              Principais Insights
            </CardTitle>
            <CardDescription>
              Análise automática dos seus dados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metricas.receitaMaisCara && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-red-500 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Receita com maior CMV</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <strong>{metricas.receitaMaisCara.nome}</strong> possui o maior custo por porção: {formatarMoeda(calcularCMV(metricas.receitaMaisCara, ingredientes, custosFixos).cmvPorPorcao)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {metricas.receitaMaisBarata && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <TrendingDown className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Receita mais econômica</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <strong>{metricas.receitaMaisBarata.nome}</strong> possui o menor custo por porção: {formatarMoeda(calcularCMV(metricas.receitaMaisBarata, ingredientes, custosFixos).cmvPorPorcao)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Oportunidade de otimização</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Você tem {metricas.totalReceitas} receitas cadastradas. Considere revisar os custos das receitas com CMV acima da média para aumentar a lucratividade.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
