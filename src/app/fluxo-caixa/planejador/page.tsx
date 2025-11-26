"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  ArrowLeft,
  Target,
  TrendingUp,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { Progress } from '@/components/ui/progress';

export default function PlanejadorPage() {
  const router = useRouter();
  const [metaLucro, setMetaLucro] = useState(10000);
  const [precoMedio, setPrecoMedio] = useState(31.90);
  const [cmvMedio, setCmvMedio] = useState(33);

  // Desempenho atual (mockado)
  const lucroAtual = 7200;
  const progressoMeta = (lucroAtual / metaLucro) * 100;

  // Cálculos automáticos
  const margemLucro = 100 - cmvMedio - 20; // 20% para custos fixos
  const lucroUnitario = precoMedio * (margemLucro / 100);
  const unidadesNecessarias = Math.ceil(metaLucro / lucroUnitario);
  const faturamentoMinimo = unidadesNecessarias * precoMedio;
  const cmvIdeal = 30; // CMV ideal sugerido

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
              <div className="bg-gradient-to-br from-orange-500 to-yellow-600 p-2 rounded-xl">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Planejador de Lucro
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Defina metas e calcule automaticamente
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Progresso da Meta */}
          <Card className="bg-gradient-to-br from-orange-500 to-yellow-600 text-white">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Progresso da Meta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-100">Lucro Atual</p>
                  <p className="text-3xl font-bold">{formatarMoeda(lucroAtual)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-orange-100">Meta de Lucro</p>
                  <p className="text-3xl font-bold">{formatarMoeda(metaLucro)}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progresso</span>
                  <span className="font-bold">{progressoMeta.toFixed(1)}%</span>
                </div>
                <Progress value={progressoMeta} className="h-3 bg-white/20" />
              </div>
            </CardContent>
          </Card>

          {/* Configuração da Meta */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Configurar Meta de Lucro
              </CardTitle>
              <CardDescription>
                Ajuste sua meta mensal e veja os cálculos automáticos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Slider de Meta */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Meta de Lucro Mensal</Label>
                  <span className="text-2xl font-bold text-orange-600">
                    {formatarMoeda(metaLucro)}
                  </span>
                </div>
                <Slider
                  value={[metaLucro]}
                  onValueChange={(value) => setMetaLucro(value[0])}
                  min={5000}
                  max={50000}
                  step={1000}
                  className="w-full"
                />
              </div>

              {/* Preço Médio */}
              <div className="space-y-2">
                <Label htmlFor="precoMedio">Preço Médio de Venda</Label>
                <Input
                  id="precoMedio"
                  type="number"
                  step="0.01"
                  value={precoMedio}
                  onChange={(e) => setPrecoMedio(parseFloat(e.target.value) || 0)}
                />
              </div>

              {/* CMV Médio */}
              <div className="space-y-2">
                <Label htmlFor="cmvMedio">CMV Médio Atual (%)</Label>
                <Input
                  id="cmvMedio"
                  type="number"
                  step="0.1"
                  value={cmvMedio}
                  onChange={(e) => setCmvMedio(parseFloat(e.target.value) || 0)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Cálculos Automáticos */}
          <Card>
            <CardHeader>
              <CardTitle>Cálculos Automáticos</CardTitle>
              <CardDescription>
                O que você precisa fazer para atingir sua meta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Unidades Necessárias</p>
                  <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    {unidadesNecessarias}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    unidades/mês
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Faturamento Mínimo</p>
                  <p className="text-4xl font-bold text-green-600 dark:text-green-400">
                    {formatarMoeda(faturamentoMinimo)}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    por mês
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">CMV Ideal</p>
                  <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                    {cmvIdeal}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    recomendado
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Insight Principal */}
          <Card className="border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <Lightbulb className="w-5 h-5" />
                Insight Personalizado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-orange-50 dark:bg-orange-950 p-6 rounded-lg">
                <p className="text-lg text-orange-800 dark:text-orange-200">
                  💡 Você precisa vender <span className="font-bold">{unidadesNecessarias} unidades</span> de X-Bacon a{' '}
                  <span className="font-bold">{formatarMoeda(precoMedio)}</span> para atingir sua meta de{' '}
                  <span className="font-bold">{formatarMoeda(metaLucro)}</span> de lucro mensal.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Sugestões de Ações */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Sugestões de Ações para Atingir a Meta
              </CardTitle>
              <CardDescription>
                Estratégias recomendadas baseadas em IA
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800 dark:text-green-200">
                      Otimizar 3 receitas mais vendidas
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Reduzir CMV em 2-3% pode aumentar seu lucro em até R$ 800/mês
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-800 dark:text-blue-200">
                      Reduzir desperdício em 5%
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Controle de porções e estoque pode economizar R$ 410/mês
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-purple-800 dark:text-purple-200">
                      Aumentar ticket médio em 10%
                    </p>
                    <p className="text-sm text-purple-700 dark:text-purple-300">
                      Combos e upselling podem gerar R$ 1.540 extras por mês
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
