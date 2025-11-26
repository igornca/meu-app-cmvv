"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Search,
  DollarSign,
  TrendingUp,
  Package,
  Eye,
  Grid3x3,
  Layers,
  Save,
  RotateCcw
} from 'lucide-react';
import { getIngredientes, getCustosFixos } from '@/lib/storage';
import { Ingrediente, CustoFixo } from '@/lib/types';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

interface IngredientePrato {
  ingrediente: Ingrediente;
  quantidade: number;
  posicao: { x: number; y: number };
}

export default function MontagemVisualPage() {
  const router = useRouter();
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [custosFixos, setCustosFixos] = useState<CustoFixo[]>([]);
  const [ingredientesPrato, setIngredientesPrato] = useState<IngredientePrato[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [nomePrato, setNomePrato] = useState('');
  const [rendimento, setRendimento] = useState(1);
  const [visualizacao, setVisualizacao] = useState<'2d' | '3d'>('2d');
  const [draggedItem, setDraggedItem] = useState<Ingrediente | null>(null);

  useEffect(() => {
    setIngredientes(getIngredientes());
    setCustosFixos(getCustosFixos());
  }, []);

  const ingredientesFiltrados = ingredientes.filter(ing =>
    ing.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDragStart = (ingrediente: Ingrediente) => {
    setDraggedItem(ingrediente);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!draggedItem) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const jaExiste = ingredientesPrato.find(
      ip => ip.ingrediente.id === draggedItem.id
    );

    if (jaExiste) {
      toast.error('Ingrediente já adicionado ao prato');
      return;
    }

    setIngredientesPrato([
      ...ingredientesPrato,
      {
        ingrediente: draggedItem,
        quantidade: 0.1,
        posicao: { x, y }
      }
    ]);

    setDraggedItem(null);
    toast.success(`${draggedItem.nome} adicionado ao prato`);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const removerIngrediente = (ingredienteId: string) => {
    setIngredientesPrato(ingredientesPrato.filter(ip => ip.ingrediente.id !== ingredienteId));
    toast.success('Ingrediente removido');
  };

  const atualizarQuantidade = (ingredienteId: string, quantidade: number) => {
    setIngredientesPrato(ingredientesPrato.map(ip =>
      ip.ingrediente.id === ingredienteId
        ? { ...ip, quantidade }
        : ip
    ));
  };

  // Cálculos financeiros
  const calcularCustoTotal = () => {
    return ingredientesPrato.reduce((total, ip) => {
      const custoUnitario = ip.ingrediente.precoCompra / ip.ingrediente.quantidadeComprada;
      return total + (custoUnitario * ip.quantidade);
    }, 0);
  };

  const calcularCustoFixoPorPrato = () => {
    const totalCustosFixos = custosFixos
      .filter(cf => cf.tipo === 'por-prato')
      .reduce((sum, cf) => sum + cf.valor, 0);
    return totalCustosFixos;
  };

  const custoTotal = calcularCustoTotal();
  const custoFixoTotal = calcularCustoFixoPorPrato();
  const cmvTotal = custoTotal + custoFixoTotal;
  const cmvPorPorcao = rendimento > 0 ? cmvTotal / rendimento : 0;

  const precoSugerido30 = cmvPorPorcao / 0.7; // 30% de margem
  const precoSugerido40 = cmvPorPorcao / 0.6; // 40% de margem
  const precoSugerido50 = cmvPorPorcao / 0.5; // 50% de margem

  const limparPrato = () => {
    setIngredientesPrato([]);
    setNomePrato('');
    setRendimento(1);
    toast.success('Prato limpo');
  };

  const salvarPrato = () => {
    if (!nomePrato.trim()) {
      toast.error('Digite um nome para o prato');
      return;
    }
    if (ingredientesPrato.length === 0) {
      toast.error('Adicione pelo menos um ingrediente');
      return;
    }
    if (rendimento <= 0) {
      toast.error('O rendimento deve ser maior que zero');
      return;
    }

    // Aqui você pode salvar o prato no localStorage ou enviar para API
    toast.success('Prato salvo com sucesso!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                  Montagem Visual de Pratos
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Arraste ingredientes e visualize seu prato em tempo real
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={limparPrato}
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Limpar
              </Button>
              <Button
                size="sm"
                onClick={salvarPrato}
                className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <Save className="w-4 h-4" />
                Salvar Prato
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Galeria de Ingredientes */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-500" />
                Galeria de Ingredientes
              </CardTitle>
              <CardDescription>
                Arraste os ingredientes para o prato
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Busca */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar ingredientes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Lista de Ingredientes */}
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {ingredientesFiltrados.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    Nenhum ingrediente encontrado
                  </p>
                ) : (
                  ingredientesFiltrados.map((ingrediente) => (
                    <div
                      key={ingrediente.id}
                      draggable
                      onDragStart={() => handleDragStart(ingrediente)}
                      className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-lg border-2 border-dashed border-purple-300 dark:border-purple-600 cursor-move hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {ingrediente.nome}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {formatarMoeda(ingrediente.precoCompra)} / {ingrediente.quantidadeComprada}{ingrediente.unidadeMedida}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-white dark:bg-gray-800">
                          {ingrediente.unidadeMedida}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Visualizador do Prato */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-pink-500" />
                    Visualizador do Prato
                  </CardTitle>
                  <CardDescription>
                    Arraste ingredientes aqui para montar seu prato
                  </CardDescription>
                </div>
                <Tabs value={visualizacao} onValueChange={(v) => setVisualizacao(v as '2d' | '3d')}>
                  <TabsList>
                    <TabsTrigger value="2d" className="gap-2">
                      <Grid3x3 className="w-4 h-4" />
                      2D
                    </TabsTrigger>
                    <TabsTrigger value="3d" className="gap-2">
                      <Layers className="w-4 h-4" />
                      3D
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Informações do Prato */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Nome do Prato</Label>
                  <Input
                    placeholder="Ex: Risoto de Camarão"
                    value={nomePrato}
                    onChange={(e) => setNomePrato(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Rendimento (porções)</Label>
                  <Input
                    type="number"
                    min="1"
                    value={rendimento}
                    onChange={(e) => setRendimento(Number(e.target.value))}
                  />
                </div>
              </div>

              {/* Área de Montagem */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className={`relative w-full h-[400px] rounded-xl border-4 border-dashed ${
                  visualizacao === '2d'
                    ? 'bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 border-purple-300 dark:border-purple-600'
                    : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 border-pink-300 dark:border-pink-600'
                } overflow-hidden`}
              >
                {ingredientesPrato.length === 0 ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">
                        Arraste ingredientes aqui para começar
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Prato circular de fundo */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white dark:bg-gray-800 shadow-2xl border-8 border-gray-200 dark:border-gray-700" />
                    
                    {/* Ingredientes posicionados */}
                    {ingredientesPrato.map((ip, index) => (
                      <div
                        key={ip.ingrediente.id}
                        style={{
                          position: 'absolute',
                          left: `${ip.posicao.x}%`,
                          top: `${ip.posicao.y}%`,
                          transform: 'translate(-50%, -50%)',
                          zIndex: 10 + index
                        }}
                        className={`${
                          visualizacao === '3d' ? 'animate-pulse' : ''
                        }`}
                      >
                        <div className="relative group">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold shadow-lg ${
                            visualizacao === '3d' ? 'shadow-2xl' : ''
                          }`}>
                            {ip.ingrediente.nome.substring(0, 2).toUpperCase()}
                          </div>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="absolute -top-2 -right-2 w-6 h-6 p-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removerIngrediente(ip.ingrediente.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {ip.ingrediente.nome}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Lista de Ingredientes Adicionados */}
              {ingredientesPrato.length > 0 && (
                <div className="space-y-2">
                  <Label>Ingredientes no Prato</Label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {ingredientesPrato.map((ip) => (
                      <div
                        key={ip.ingrediente.id}
                        className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-sm text-gray-900 dark:text-white">
                            {ip.ingrediente.nome}
                          </p>
                        </div>
                        <Input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={ip.quantidade}
                          onChange={(e) => atualizarQuantidade(ip.ingrediente.id, Number(e.target.value))}
                          className="w-24"
                        />
                        <span className="text-xs text-gray-600 dark:text-gray-400 w-12">
                          {ip.ingrediente.unidadeMedida}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removerIngrediente(ip.ingrediente.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Resumo Financeiro em Destaque */}
        <Card className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <DollarSign className="w-6 h-6" />
              Resumo Financeiro
            </CardTitle>
            <CardDescription className="text-purple-100">
              Análise de custos e precificação sugerida
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Custo dos Ingredientes */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-purple-100 mb-1">Custo Ingredientes</p>
                <p className="text-2xl font-bold">{formatarMoeda(custoTotal)}</p>
              </div>

              {/* Custos Fixos */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-purple-100 mb-1">Custos Fixos</p>
                <p className="text-2xl font-bold">{formatarMoeda(custoFixoTotal)}</p>
              </div>

              {/* CMV Total */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-purple-100 mb-1">CMV Total</p>
                <p className="text-2xl font-bold">{formatarMoeda(cmvTotal)}</p>
              </div>

              {/* CMV por Porção */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-purple-100 mb-1">CMV por Porção</p>
                <p className="text-2xl font-bold">{formatarMoeda(cmvPorPorcao)}</p>
              </div>

              {/* Ingredientes */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-purple-100 mb-1">Ingredientes</p>
                <p className="text-2xl font-bold">{ingredientesPrato.length}</p>
              </div>
            </div>

            {/* Preços Sugeridos */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Preços Sugeridos por Porção
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-2 border-white/20">
                  <p className="text-sm text-purple-100 mb-1">Margem 30%</p>
                  <p className="text-3xl font-bold">{formatarMoeda(precoSugerido30)}</p>
                  <p className="text-xs text-purple-100 mt-2">
                    Lucro: {formatarMoeda(precoSugerido30 - cmvPorPorcao)}
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-2 border-yellow-300">
                  <p className="text-sm text-purple-100 mb-1">Margem 40% ⭐</p>
                  <p className="text-3xl font-bold">{formatarMoeda(precoSugerido40)}</p>
                  <p className="text-xs text-purple-100 mt-2">
                    Lucro: {formatarMoeda(precoSugerido40 - cmvPorPorcao)}
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border-2 border-white/20">
                  <p className="text-sm text-purple-100 mb-1">Margem 50%</p>
                  <p className="text-3xl font-bold">{formatarMoeda(precoSugerido50)}</p>
                  <p className="text-xs text-purple-100 mt-2">
                    Lucro: {formatarMoeda(precoSugerido50 - cmvPorPorcao)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
