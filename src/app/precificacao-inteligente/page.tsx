"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  DollarSign,
  TrendingUp,
  Calculator,
  Target,
  MapPin,
  Store,
  AlertCircle,
  CheckCircle,
  Zap
} from 'lucide-react';
import { getReceitas, getIngredientes, getCustosFixos } from '@/lib/storage';
import { Receita, Ingrediente, CustoFixo } from '@/lib/types';
import { calcularCMV, formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

interface Concorrente {
  id: string;
  nome: string;
  distancia: number;
  preco: number;
  qualidade: 'baixa' | 'media' | 'alta';
}

export default function PrecificacaoInteligentePage() {
  const router = useRouter();
  const [receitas, setReceitas] = useState<Receita[]>([]);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [custosFixos, setCustosFixos] = useState<CustoFixo[]>([]);
  
  const [receitaSelecionada, setReceitaSelecionada] = useState<string>('');
  const [margemLucro, setMargemLucro] = useState(40);
  const [unidadesVendidas, setUnidadesVendidas] = useState(100);
  
  // Concorrentes simulados
  const [concorrentes] = useState<Concorrente[]>([
    { id: '1', nome: 'Restaurante A', distancia: 0.5, preco: 45.00, qualidade: 'alta' },
    { id: '2', nome: 'Restaurante B', distancia: 1.2, preco: 35.00, qualidade: 'media' },
    { id: '3', nome: 'Restaurante C', distancia: 0.8, preco: 52.00, qualidade: 'alta' },
    { id: '4', nome: 'Restaurante D', distancia: 2.0, preco: 28.00, qualidade: 'baixa' },
    { id: '5', nome: 'Restaurante E', distancia: 1.5, preco: 38.00, qualidade: 'media' },
  ]);

  useEffect(() => {
    setReceitas(getReceitas());
    setIngredientes(getIngredientes());
    setCustosFixos(getCustosFixos());
  }, []);

  const receita = receitas.find(r => r.id === receitaSelecionada);
  const cmvData = receita ? calcularCMV(receita, ingredientes, custosFixos) : null;

  // Cálculos em tempo real
  const cmvPorPorcao = cmvData?.cmvPorPorcao || 0;
  const precoSugerido = cmvPorPorcao > 0 ? cmvPorPorcao / (1 - margemLucro / 100) : 0;
  const lucroUnitario = precoSugerido - cmvPorPorcao;
  const lucroTotal = lucroUnitario * unidadesVendidas;
  const receitaTotal = precoSugerido * unidadesVendidas;
  const custoTotal = cmvPorPorcao * unidadesVendidas;

  // Análise de mercado
  const precoMedioConcorrentes = concorrentes.reduce((acc, c) => acc + c.preco, 0) / concorrentes.length;
  const precoMinimo = Math.min(...concorrentes.map(c => c.preco));
  const precoMaximo = Math.max(...concorrentes.map(c => c.preco));
  
  const precoIdealMercado = () => {
    // Considera qualidade e distância
    const concorrentesProximos = concorrentes.filter(c => c.distancia <= 1.5);
    if (concorrentesProximos.length === 0) return precoMedioConcorrentes;
    
    const precoMedio = concorrentesProximos.reduce((acc, c) => acc + c.preco, 0) / concorrentesProximos.length;
    return precoMedio;
  };

  const precoIdeal = precoIdealMercado();

  const analisarPosicionamento = () => {
    if (precoSugerido < precoMinimo) {
      return {
        status: 'baixo',
        mensagem: 'Seu preço está abaixo do mercado. Você pode estar perdendo margem de lucro.',
        cor: 'text-yellow-600 dark:text-yellow-400',
        icon: AlertCircle
      };
    } else if (precoSugerido > precoMaximo) {
      return {
        status: 'alto',
        mensagem: 'Seu preço está acima do mercado. Certifique-se de que seu produto justifica o valor.',
        cor: 'text-red-600 dark:text-red-400',
        icon: AlertCircle
      };
    } else {
      return {
        status: 'ideal',
        mensagem: 'Seu preço está competitivo e dentro da faixa de mercado.',
        cor: 'text-green-600 dark:text-green-400',
        icon: CheckCircle
      };
    }
  };

  const posicionamento = analisarPosicionamento();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                  Precificação Inteligente
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Otimize seus preços com base em custos e mercado
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                Análise em Tempo Real
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configurações */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-green-500" />
                Configurações
              </CardTitle>
              <CardDescription>
                Selecione o prato e ajuste os parâmetros
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Seleção de Receita */}
              <div>
                <Label>Selecione o Prato</Label>
                <Select value={receitaSelecionada} onValueChange={setReceitaSelecionada}>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolha uma receita" />
                  </SelectTrigger>
                  <SelectContent>
                    {receitas.length === 0 ? (
                      <SelectItem value="none" disabled>Nenhuma receita cadastrada</SelectItem>
                    ) : (
                      receitas.map(receita => (
                        <SelectItem key={receita.id} value={receita.id}>
                          {receita.nome}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* Slider de Margem de Lucro */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Margem de Lucro Desejada
                  </Label>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500">
                    {margemLucro}%
                  </Badge>
                </div>
                <Slider
                  value={[margemLucro]}
                  onValueChange={(value) => setMargemLucro(value[0])}
                  min={10}
                  max={80}
                  step={1}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>10%</span>
                  <span>80%</span>
                </div>
              </div>

              {/* Unidades Vendidas */}
              <div>
                <Label>Unidades Vendidas (Simulação)</Label>
                <Input
                  type="number"
                  min="1"
                  value={unidadesVendidas}
                  onChange={(e) => setUnidadesVendidas(Number(e.target.value))}
                  className="mt-2"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Simule o lucro com base no volume de vendas
                </p>
              </div>

              {/* CMV do Prato */}
              {cmvData && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CMV por Porção</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatarMoeda(cmvPorPorcao)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resultado da Precificação */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-500" />
                Preço Sugerido em Tempo Real
              </CardTitle>
              <CardDescription>
                Baseado na margem de lucro e custos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!receitaSelecionada ? (
                <div className="text-center py-12 text-gray-500">
                  Selecione uma receita para começar
                </div>
              ) : (
                <>
                  {/* Preço Sugerido Destaque */}
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl p-8 text-center">
                    <p className="text-lg mb-2">Preço Sugerido</p>
                    <p className="text-6xl font-bold mb-4">{formatarMoeda(precoSugerido)}</p>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <div>
                        <p className="opacity-80">CMV</p>
                        <p className="font-semibold">{formatarMoeda(cmvPorPorcao)}</p>
                      </div>
                      <div className="w-px h-8 bg-white/30" />
                      <div>
                        <p className="opacity-80">Lucro</p>
                        <p className="font-semibold">{formatarMoeda(lucroUnitario)}</p>
                      </div>
                      <div className="w-px h-8 bg-white/30" />
                      <div>
                        <p className="opacity-80">Margem</p>
                        <p className="font-semibold">{margemLucro}%</p>
                      </div>
                    </div>
                  </div>

                  {/* Simulação de Lucro */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5 text-green-500" />
                      Simulação de Lucro
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Receita Total</p>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {formatarMoeda(receitaTotal)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {unidadesVendidas} unidades × {formatarMoeda(precoSugerido)}
                        </p>
                      </div>

                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Custo Total</p>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {formatarMoeda(custoTotal)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {unidadesVendidas} unidades × {formatarMoeda(cmvPorPorcao)}
                        </p>
                      </div>

                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Lucro Total</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {formatarMoeda(lucroTotal)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {unidadesVendidas} unidades × {formatarMoeda(lucroUnitario)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Análise de Posicionamento */}
                  <div className={`p-4 rounded-lg border-l-4 ${
                    posicionamento.status === 'ideal' 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-500' 
                      : posicionamento.status === 'baixo'
                      ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500'
                      : 'bg-red-50 dark:bg-red-900/20 border-red-500'
                  }`}>
                    <div className="flex items-start gap-3">
                      <posicionamento.icon className={`w-5 h-5 mt-0.5 ${posicionamento.cor}`} />
                      <div>
                        <p className={`font-semibold ${posicionamento.cor}`}>
                          Análise de Posicionamento
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {posicionamento.mensagem}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Análise de Mercado */}
        {receitaSelecionada && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                Análise de Mercado - Concorrentes Próximos
              </CardTitle>
              <CardDescription>
                Compare seu preço com estabelecimentos da região
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Resumo do Mercado */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Preço Médio</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatarMoeda(precoMedioConcorrentes)}
                  </p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Preço Mínimo</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatarMoeda(precoMinimo)}
                  </p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Preço Máximo</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatarMoeda(precoMaximo)}
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg">
                  <p className="text-sm opacity-90 mb-1">Preço Ideal de Mercado</p>
                  <p className="text-2xl font-bold">
                    {formatarMoeda(precoIdeal)}
                  </p>
                </div>
              </div>

              {/* Lista de Concorrentes */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Concorrentes na Região
                </h3>
                {concorrentes.map((concorrente) => (
                  <div
                    key={concorrente.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {concorrente.nome}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {concorrente.distancia} km de distância
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        {formatarMoeda(concorrente.preco)}
                      </p>
                      <Badge
                        variant="outline"
                        className={
                          concorrente.qualidade === 'alta'
                            ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                            : concorrente.qualidade === 'media'
                            ? 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                            : 'bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                        }
                      >
                        {concorrente.qualidade === 'alta' ? 'Alta' : concorrente.qualidade === 'media' ? 'Média' : 'Básica'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
