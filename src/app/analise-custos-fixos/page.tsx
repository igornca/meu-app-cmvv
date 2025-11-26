"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Zap,
  Calendar,
  BarChart3,
  PieChart
} from 'lucide-react';
import { getCustosFixos, getReceitas } from '@/lib/storage';
import { CustoFixo, Receita } from '@/lib/types';
import { formatarMoeda } from '@/lib/cmv-calculator';

export default function AnaliseCustosFixosPage() {
  const router = useRouter();
  const [custosFixos, setCustosFixos] = useState<CustoFixo[]>([]);
  const [receitas, setReceitas] = useState<Receita[]>([]);
  const [periodoAnalise, setPeriodoAnalise] = useState<'diario' | 'mensal'>('mensal');

  useEffect(() => {
    setCustosFixos(getCustosFixos());
    setReceitas(getReceitas());
  }, []);

  // Calcular totais por tipo
  const custosMensais = custosFixos.filter(c => c.tipo === 'mensal');
  const custosDiarios = custosFixos.filter(c => c.tipo === 'diario');
  const custosPorPrato = custosFixos.filter(c => c.tipo === 'por-prato');

  const totalMensal = custosMensais.reduce((acc, c) => acc + c.valor, 0);
  const totalDiario = custosDiarios.reduce((acc, c) => acc + c.valor, 0);
  const totalPorPrato = custosPorPrato.reduce((acc, c) => acc + c.valor, 0);

  // Projeções
  const totalDiarioProjetado = totalDiario * 30;
  const totalGeralMensal = totalMensal + totalDiarioProjetado;
  const mediaDiaria = totalGeralMensal / 30;

  // Análise por categoria
  const categorias = [
    { nome: 'Energia', custos: custosFixos.filter(c => c.nome.toLowerCase().includes('energia') || c.nome.toLowerCase().includes('luz')) },
    { nome: 'Gás', custos: custosFixos.filter(c => c.nome.toLowerCase().includes('gás') || c.nome.toLowerCase().includes('gas')) },
    { nome: 'Água', custos: custosFixos.filter(c => c.nome.toLowerCase().includes('água') || c.nome.toLowerCase().includes('agua')) },
    { nome: 'Aluguel', custos: custosFixos.filter(c => c.nome.toLowerCase().includes('aluguel')) },
    { nome: 'Pessoal', custos: custosFixos.filter(c => c.nome.toLowerCase().includes('salário') || c.nome.toLowerCase().includes('salario') || c.nome.toLowerCase().includes('funcionário')) },
    { nome: 'Outros', custos: [] }
  ];

  // Calcular "Outros"
  const custosCategorizados = categorias.slice(0, -1).flatMap(cat => cat.custos.map(c => c.id));
  categorias[categorias.length - 1].custos = custosFixos.filter(c => !custosCategorizados.includes(c.id));

  const categoriasComValor = categorias.map(cat => ({
    ...cat,
    total: cat.custos.reduce((acc, c) => acc + c.valor, 0)
  })).filter(cat => cat.total > 0);

  // Impacto nos pratos
  const impactoPorPrato = receitas.length > 0 ? totalGeralMensal / (receitas.length * 30) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/')}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                Análise de Custos Fixos
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Visão detalhada dos custos operacionais
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Cards de Resumo */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-3">
                <CardDescription>Total Mensal</CardDescription>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-blue-500" />
                  {formatarMoeda(totalGeralMensal)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Custos fixos + projeção diária
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <CardDescription>Média Diária</CardDescription>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-500" />
                  {formatarMoeda(mediaDiaria)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Custo operacional por dia
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-3">
                <CardDescription>Impacto por Prato</CardDescription>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-500" />
                  {formatarMoeda(impactoPorPrato)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Custo fixo médio por receita
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardHeader className="pb-3">
                <CardDescription>Total de Custos</CardDescription>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-500" />
                  {custosFixos.length}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Itens cadastrados
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Análise por Tipo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Custos Mensais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
                    <span className="font-semibold text-lg">{formatarMoeda(totalMensal)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Itens</span>
                    <span className="font-medium">{custosMensais.length}</span>
                  </div>
                  {custosMensais.length > 0 && (
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                      {custosMensais.slice(0, 3).map(custo => (
                        <div key={custo.id} className="flex justify-between text-xs">
                          <span className="text-gray-600 dark:text-gray-400 truncate mr-2">{custo.nome}</span>
                          <span className="font-medium">{formatarMoeda(custo.valor)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  Custos Diários
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Por dia</span>
                    <span className="font-semibold text-lg">{formatarMoeda(totalDiario)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Projeção mensal</span>
                    <span className="font-medium">{formatarMoeda(totalDiarioProjetado)}</span>
                  </div>
                  {custosDiarios.length > 0 && (
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                      {custosDiarios.slice(0, 3).map(custo => (
                        <div key={custo.id} className="flex justify-between text-xs">
                          <span className="text-gray-600 dark:text-gray-400 truncate mr-2">{custo.nome}</span>
                          <span className="font-medium">{formatarMoeda(custo.valor)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-500" />
                  Custos por Prato
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Por unidade</span>
                    <span className="font-semibold text-lg">{formatarMoeda(totalPorPrato)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Itens</span>
                    <span className="font-medium">{custosPorPrato.length}</span>
                  </div>
                  {custosPorPrato.length > 0 && (
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                      {custosPorPrato.slice(0, 3).map(custo => (
                        <div key={custo.id} className="flex justify-between text-xs">
                          <span className="text-gray-600 dark:text-gray-400 truncate mr-2">{custo.nome}</span>
                          <span className="font-medium">{formatarMoeda(custo.valor)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Análise por Categoria */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Distribuição por Categoria
              </CardTitle>
              <CardDescription>
                Análise dos custos fixos por tipo de despesa
              </CardDescription>
            </CardHeader>
            <CardContent>
              {categoriasComValor.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  Nenhum custo fixo cadastrado
                </div>
              ) : (
                <div className="space-y-4">
                  {categoriasComValor.map((categoria, index) => {
                    const percentual = (categoria.total / totalGeralMensal) * 100;
                    const cores = [
                      'bg-blue-500',
                      'bg-green-500',
                      'bg-purple-500',
                      'bg-orange-500',
                      'bg-pink-500',
                      'bg-cyan-500'
                    ];
                    const cor = cores[index % cores.length];

                    return (
                      <div key={categoria.nome} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${cor}`}></div>
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                              {categoria.nome}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              ({categoria.custos.length} {categoria.custos.length === 1 ? 'item' : 'itens'})
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{formatarMoeda(categoria.total)}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {percentual.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`${cor} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${percentual}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Insights e Recomendações */}
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-yellow-500" />
                Insights e Recomendações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm text-gray-900 dark:text-white">
                    Adicione custos fixos ao CMV dos pratos
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Considere adicionar {formatarMoeda(impactoPorPrato)} ao custo de cada prato para cobrir despesas operacionais
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm text-gray-900 dark:text-white">
                    Monitore custos variáveis
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Energia e gás podem variar. Acompanhe mensalmente para ajustar preços
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm text-gray-900 dark:text-white">
                    Otimize operações
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Custos fixos representam {((totalGeralMensal / (totalGeralMensal + 10000)) * 100).toFixed(1)}% das despesas. Busque eficiência operacional
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Botão para gerenciar custos */}
          <Card>
            <CardContent className="pt-6 text-center">
              <Button
                onClick={() => router.push('/')}
                size="lg"
                className="gap-2 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
              >
                <Zap className="w-4 h-4" />
                Gerenciar Custos Fixos
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
