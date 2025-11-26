"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  Calendar,
  PlusCircle,
  MinusCircle,
  LineChart,
  FileText,
  Target
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function FluxoCaixaPage() {
  const router = useRouter();

  // Dados mockados para demonstração
  const saldoAtual = 7820;
  const entradasMes = 15400;
  const saidasMes = 8200;
  const lucroLiquido = entradasMes - saidasMes;
  const cmvMedio = 33;

  // Dados para o gráfico de evolução
  const ultimosDias = Array.from({ length: 30 }, (_, i) => {
    const data = new Date();
    data.setDate(data.getDate() - (29 - i));
    return data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  });

  const saldosDiarios = [
    5200, 5400, 5800, 6100, 6500, 6800, 7200, 7100, 6900, 7300,
    7600, 7900, 8200, 8500, 8300, 8100, 7800, 7500, 7200, 7400,
    7700, 8000, 8300, 8100, 7900, 7600, 7800, 8000, 7900, 7820
  ];

  const chartData = {
    labels: ultimosDias,
    datasets: [
      {
        label: 'Saldo em Caixa',
        data: saldosDiarios,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Saldo: ${formatarMoeda(context.parsed.y)}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: (value: any) => formatarMoeda(value),
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl">
                  <Wallet className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Fluxo de Caixa
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Financeiro do Chef
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Cards de Resumo */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Saldo Atual */}
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Saldo Atual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{formatarMoeda(saldoAtual)}</p>
                <p className="text-sm text-blue-100 mt-1">
                  Dinheiro em caixa hoje
                </p>
              </CardContent>
            </Card>

            {/* Entradas do Mês */}
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Entradas do Mês
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{formatarMoeda(entradasMes)}</p>
                <p className="text-sm text-green-100 mt-1">
                  Vendas, delivery, eventos
                </p>
              </CardContent>
            </Card>

            {/* Saídas do Mês */}
            <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingDown className="w-5 h-5" />
                  Saídas do Mês
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{formatarMoeda(saidasMes)}</p>
                <p className="text-sm text-red-100 mt-1">
                  Custos fixos + variáveis
                </p>
              </CardContent>
            </Card>

            {/* Lucro Líquido */}
            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Wallet className="w-5 h-5" />
                  Lucro Líquido
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{formatarMoeda(lucroLiquido)}</p>
                <p className="text-sm text-purple-100 mt-1">
                  Calculado automaticamente
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Gráfico de Evolução */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="w-5 h-5" />
                Evolução do Saldo nos Últimos 30 Dias
              </CardTitle>
              <CardDescription>
                Acompanhe picos de venda e gastos maiores
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <Line data={chartData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Alertas e Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alertas Automáticos */}
            <Card className="border-orange-200 dark:border-orange-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                  <AlertTriangle className="w-5 h-5" />
                  Alertas Automáticos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    ⚠️ Seu saldo caiu 25% nesta semana.
                  </p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    ⚠️ CMV alto + despesas fixas elevadas = risco de prejuízo no próximo mês.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Insights IA */}
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Lightbulb className="w-5 h-5" />
                  Insights IA
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    💡 Se você reduzir seu CMV em 3 pontos, seu lucro líquido sobe 12%.
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    💡 Seu CMV médio é {cmvMedio}%. Isso representa 55% dos custos variáveis do seu fluxo de caixa.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ações Rápidas */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
              <CardDescription>
                Gerencie suas entradas, saídas e projeções
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <Button
                  onClick={() => router.push('/fluxo-caixa/entradas')}
                  className="gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  <PlusCircle className="w-4 h-4" />
                  Registrar Entrada
                </Button>

                <Button
                  onClick={() => router.push('/fluxo-caixa/saidas')}
                  className="gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                >
                  <MinusCircle className="w-4 h-4" />
                  Registrar Saída
                </Button>

                <Button
                  onClick={() => router.push('/fluxo-caixa/projecao')}
                  className="gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                >
                  <LineChart className="w-4 h-4" />
                  Projeção Financeira
                </Button>

                <Button
                  onClick={() => router.push('/fluxo-caixa/relatorios')}
                  className="gap-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                >
                  <FileText className="w-4 h-4" />
                  Relatórios
                </Button>

                <Button
                  onClick={() => router.push('/fluxo-caixa/planejador')}
                  className="gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  <Target className="w-4 h-4" />
                  Planejador de Lucro
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
