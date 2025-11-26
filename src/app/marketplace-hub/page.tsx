"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Store, 
  ShoppingCart, 
  Package, 
  TrendingUp,
  Star,
  MapPin,
  ArrowLeft,
  Sparkles,
  BarChart3,
  Search,
  Filter,
  CheckCircle2,
  Heart
} from 'lucide-react';
import { getProdutos, getPedidos, getUsuarioAtual, inicializarDadosPlataforma } from '@/lib/platform-storage';
import { ProdutoMarket, Pedido } from '@/lib/platform-types';

export default function MarketplaceHub() {
  const router = useRouter();
  const [produtos, setProdutos] = useState<ProdutoMarket[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [usuario, setUsuario] = useState(getUsuarioAtual());
  const [busca, setBusca] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todos');

  useEffect(() => {
    inicializarDadosPlataforma();
    setProdutos(getProdutos());
    setPedidos(getPedidos());
  }, []);

  const meusProdutos = produtos.filter(p => p.vendedorId === usuario.id);
  const meusPedidos = pedidos.filter(p => p.compradorId === usuario.id);

  const categorias = ['Todos', 'Equipamentos', 'Insumos', 'Embalagens', 'Cursos', 'Consultorias'];

  const estatisticas = {
    totalProdutos: produtos.length,
    meusProdutos: meusProdutos.length,
    meusPedidos: meusPedidos.length,
    vendedoresAtivos: 45,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header - Estilo Mercado Livre */}
      <header className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg shadow-md">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900 dark:text-white">Marketplace B2B</h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Equipamentos e insumos</p>
                </div>
              </div>
            </div>

            {/* Barra de Busca - Estilo Mercado Livre */}
            <div className="flex-1 w-full md:max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Buscar produtos, equipamentos, insumos..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                onClick={() => router.push('/marketplace/carrinho')}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Carrinho</span>
              </Button>
              {usuario.plano === 'free' && (
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg shadow-md"
                  onClick={() => router.push('/upgrade')}
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="hidden sm:inline">Premium</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Produtos</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.totalProdutos}</p>
                </div>
                <Package className="w-7 h-7 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Vendedores</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.vendedoresAtivos}</p>
                </div>
                <Store className="w-7 h-7 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Meus Produtos</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.meusProdutos}</p>
                </div>
                <Package className="w-7 h-7 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Pedidos</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.meusPedidos}</p>
                </div>
                <ShoppingCart className="w-7 h-7 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar de Filtros - Estilo Mercado Livre */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-gray-900 dark:text-white text-base font-semibold flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Categorias</p>
                  <div className="space-y-2">
                    {categorias.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategoriaFiltro(cat.toLowerCase())}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          categoriaFiltro === cat.toLowerCase()
                            ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-medium'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Localização</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{usuario.cidade}, {usuario.estado}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vendedores</p>
                  <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Apenas verificados
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Banner Premium */}
            {usuario.plano === 'free' && (
              <Card className="bg-gradient-to-br from-purple-500 to-pink-500 border-0 rounded-xl shadow-md">
                <CardContent className="p-4">
                  <div className="text-white">
                    <Sparkles className="w-8 h-8 mb-2" />
                    <h3 className="font-bold text-base mb-1">Seja Premium</h3>
                    <p className="text-xs text-purple-100 mb-3">
                      Taxas reduzidas e mais visibilidade
                    </p>
                    <Button
                      size="sm"
                      className="w-full bg-white text-purple-600 hover:bg-gray-100 font-semibold rounded-lg"
                      onClick={() => router.push('/upgrade')}
                    >
                      Upgrade
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Grid de Produtos - Estilo Mercado Livre */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {produtos.length} produtos encontrados
              </h2>
              <Button variant="outline" size="sm" className="gap-2 border-gray-300 dark:border-gray-600 rounded-lg">
                <TrendingUp className="w-4 h-4" />
                Mais relevantes
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {produtos.slice(0, 12).map((produto) => (
                <Card 
                  key={produto.id}
                  className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer group overflow-hidden"
                  onClick={() => router.push(`/marketplace/produto/${produto.id}`)}
                >
                  {/* Imagem do Produto */}
                  <div className="relative h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <img
                      src={produto.fotos[0] || 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop'}
                      alt={produto.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {produto.premiumBoost && (
                      <Badge className="absolute top-2 left-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Destaque
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 rounded-full p-2"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>

                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {produto.titulo}
                      </h3>
                      
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">(128)</span>
                      </div>

                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          R$ {produto.preco.toFixed(2)}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">/ {produto.unidade}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <MapPin className="w-3 h-3" />
                        <span>{produto.localizacao}</span>
                      </div>

                      {produto.vendedorVerificado && (
                        <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span className="font-medium">Vendedor verificado</span>
                        </div>
                      )}

                      <Button
                        size="sm"
                        className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg mt-2"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        Adicionar ao carrinho
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Navegação de Páginas */}
            <div className="mt-6 flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-600 rounded-lg">
                Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-green-600 text-white border-0 rounded-lg">
                1
              </Button>
              <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-600 rounded-lg">
                2
              </Button>
              <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-600 rounded-lg">
                3
              </Button>
              <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-600 rounded-lg">
                Próximo
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
