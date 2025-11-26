"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  ArrowLeft,
  LineChart,
  TrendingUp,
  TrendingDown,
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

export default function ProjecaoPage() {
  const router = useRouter();
  const [aumentoVendas, setAumentoVendas] = useState(0);
  const [reducaoCustos, setReducaoCustos] = useState(0);

  // Dados base
  const entradasBase = 15400;
  const saidasBase = 8200;
  const lucroBase = entradasBase - saidasBase;

  // Cálculos de simulação
  const entradasProjetadas = entradasBase * (1 + aumentoVendas / 100);
  const saidasProjetadas = saidasBase * (1 - reducaoCustos / 100);
  const lucroProjetado = entradasProjetadas - saidasProjetadas;
  const aumentoLucro = ((lucroProjetado - lucroBase) / lucroBase) * 100;

  // Dados para o gráfico
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  
  const entradasMensais = meses.map((_, i) => 
    entradasBase * (1 + (aumentoVendas / 100) * ((i + 1) / 6))
  );
  
  const saidasMensais = meses.map((_, i) => 
    saidasBase * (1 - (reducaoCustos / 100) * ((i + 1) / 6))
  );

  const chartData = {
    labels: meses,
    datasets: [
      {
        label: 'Entradas Projetadas',
        data: entradasMensais,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Saídas Projetadas',
        data: saidasMensais,
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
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
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ${formatarMoeda(context.parsed.y)}`,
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/fluxo-caixa')}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
                <LineChart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Projeção Financeira
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  IA Assistida - Preveja o futuro do seu caixa
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Controles de Simulação */}
          <Card>
            <CardHeader>
              <CardTitle>Simulador de Cenários</CardTitle>
              <CardDescription>
                Ajuste os parâmetros e veja o impacto no seu lucro
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Aumento de Vendas */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    Simular Aumento de Vendas
                  </Label>
                  <span className="text-2xl font-bold text-green-600">
                    +{aumentoVendas}%
                  </span>
                </div>
                <Slider
                  value={[aumentoVendas]}
                  onValueChange={(value) => setAumentoVendas(value[0])}
                  max={50}
                  step={1}
                  className="w-full"
                />
              </div>

              {/* Redução de Custos */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-blue-600" />
                    Simular Redução de Custos
                  </Label>
                  <span className="text-2xl font-bold text-blue-600">
                    -{reducaoCustos}%
                  </span>
                </div>
                <Slider
                  value={[reducaoCustos]}
                  onValueChange={(value) => setReducaoCustos(value[0])}
                  max={30}
                  step={1}
                  className="w-full"
                />
              </div>

              {/* Resultado da Simulação */}
              <div className="mt-6 p-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl text-white">
                <h3 className="text-lg font-semibold mb-4">Resultado da Simulação</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-purple-100">Entradas Projetadas</p>
                    <p className="text-2xl font-bold">{formatarMoeda(entradasProjetadas)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-100">Saídas Projetadas</p>
                    <p className="text-2xl font-bold">{formatarMoeda(saidasProjetadas)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-100">Lucro Projetado</p>
                    <p className="text-2xl font-bold">{formatarMoeda(lucroProjetado)}</p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <p className="text-center text-lg">
                    💡 Com <span className="font-bold">+{aumentoVendas}% de vendas</span> e{' '}
                    <span className="font-bold">-{reducaoCustos}% de custos</span>, seu lucro líquido pode{' '}
                    <span className="font-bold text-yellow-300">
                      {aumentoLucro > 0 ? 'subir' : 'cair'} {Math.abs(aumentoLucro).toFixed(1)}%
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Gráfico de Projeção */}
          <Card>
            <CardHeader>
              <CardTitle>Projeção de 6 Meses</CardTitle>
              <CardDescription>
                Visualize a evolução projetada do seu fluxo de caixa
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <Line data={chartData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Ponto de Equilíbrio */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Ponto de Equilíbrio (Break-Even)
              </CardTitle>
              <CardDescription>
                Quanto você precisa faturar para cobrir todos os custos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Custos Fixos Mensais</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {formatarMoeda(saidasBase * 0.4)}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Custos Variáveis Mensais</p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                    {formatarMoeda(saidasBase * 0.6)}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Faturamento Mínimo</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {formatarMoeda(saidasBase)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
