"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Megaphone, 
  TrendingUp, 
  BarChart3, 
  Target,
  Eye,
  MousePointer,
  DollarSign,
  ArrowLeft,
  Sparkles,
  PlayCircle,
  CheckCircle
} from 'lucide-react';
import { getAnuncios, getUsuarioAtual, inicializarDadosPlataforma } from '@/lib/platform-storage';
import { Anuncio } from '@/lib/platform-types';

export default function AnunciosHub() {
  const router = useRouter();
  const [anuncios, setAnuncios] = useState<Anuncio[]>([]);
  const [usuario, setUsuario] = useState(getUsuarioAtual());

  useEffect(() => {
    inicializarDadosPlataforma();
    setAnuncios(getAnuncios());
  }, []);

  const meusAnuncios = anuncios.filter(a => a.anuncianteId === usuario.id);
  const anunciosAtivos = meusAnuncios.filter(a => a.status === 'ativo');
  const totalGasto = meusAnuncios.reduce((acc, a) => acc + a.orcamento.gasto, 0);
  const totalImpressoes = meusAnuncios.reduce((acc, a) => acc + a.metricas.impressoes, 0);
  const totalCliques = meusAnuncios.reduce((acc, a) => acc + a.metricas.cliques, 0);

  const estatisticas = {
    meusAnuncios: meusAnuncios.length,
    anunciosAtivos: anunciosAtivos.length,
    totalGasto,
    totalImpressoes,
    totalCliques,
    ctrMedio: totalImpressoes > 0 ? (totalCliques / totalImpressoes * 100).toFixed(2) : 0,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="text-gray-300 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
                  <Megaphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Central de Anúncios</h1>
                  <p className="text-sm text-gray-400">Promova seus produtos e serviços</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="gap-2 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
                onClick={() => router.push('/anuncios/criar')}
              >
                <PlayCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Criar Anúncio</span>
              </Button>
              {usuario.plano === 'free' && (
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  onClick={() => router.push('/upgrade')}
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="hidden sm:inline">Upgrade Premium</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Anúncios Ativos</p>
                  <p className="text-2xl font-bold text-white">{estatisticas.anunciosAtivos}</p>
                </div>
                <Megaphone className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Gasto</p>
                  <p className="text-2xl font-bold text-white">
                    R$ {estatisticas.totalGasto.toFixed(2)}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Impressões</p>
                  <p className="text-2xl font-bold text-white">
                    {estatisticas.totalImpressoes.toLocaleString()}
                  </p>
                </div>
                <Eye className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">CTR Médio</p>
                  <p className="text-2xl font-bold text-white">{estatisticas.ctrMedio}%</p>
                </div>
                <MousePointer className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navegação Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Criar Anúncio */}
          <Card 
            className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:border-blue-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/criar')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/20 p-3 rounded-xl group-hover:bg-blue-500/30 transition-colors">
                  <PlayCircle className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Criar Anúncio</CardTitle>
                  <CardDescription className="text-gray-400">
                    Lance uma nova campanha
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Crie anúncios para produtos, posts ou perfil com segmentação avançada.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Target className="w-4 h-4" />
                <span>Segmente por cidade, segmento e papel</span>
              </div>
            </CardContent>
          </Card>

          {/* Meus Anúncios */}
          <Card 
            className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20 hover:border-green-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/meus-anuncios')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-green-500/20 p-3 rounded-xl group-hover:bg-green-500/30 transition-colors">
                  <Megaphone className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Meus Anúncios</CardTitle>
                  <CardDescription className="text-gray-400">
                    Gerencie suas campanhas
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Visualize, edite, pause ou cancele seus anúncios ativos.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <CheckCircle className="w-4 h-4" />
                <span>{estatisticas.meusAnuncios} anúncios criados</span>
              </div>
            </CardContent>
          </Card>

          {/* Relatórios */}
          <Card 
            className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/relatorios')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-purple-500/20 p-3 rounded-xl group-hover:bg-purple-500/30 transition-colors">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Relatórios</CardTitle>
                  <CardDescription className="text-gray-400">
                    Análise de performance
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Veja métricas detalhadas: impressões, cliques, CTR, CPC, CPM e conversões.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <BarChart3 className="w-4 h-4" />
                <span>Dados em tempo real</span>
              </div>
            </CardContent>
          </Card>

          {/* Performance */}
          <Card 
            className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border-cyan-500/20 hover:border-cyan-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/performance')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-cyan-500/20 p-3 rounded-xl group-hover:bg-cyan-500/30 transition-colors">
                  <TrendingUp className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Performance</CardTitle>
                  <CardDescription className="text-gray-400">
                    Otimize suas campanhas
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Insights e sugestões para melhorar o desempenho dos seus anúncios.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span>CTR médio: {estatisticas.ctrMedio}%</span>
              </div>
            </CardContent>
          </Card>

          {/* Orçamento */}
          <Card 
            className="bg-gradient-to-br from-yellow-500/10 to-orange-600/10 border-yellow-500/20 hover:border-yellow-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/orcamento')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500/20 p-3 rounded-xl group-hover:bg-yellow-500/30 transition-colors">
                  <DollarSign className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Orçamento</CardTitle>
                  <CardDescription className="text-gray-400">
                    Controle de gastos
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Gerencie seu orçamento de anúncios e histórico de gastos.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <DollarSign className="w-4 h-4" />
                <span>Gasto total: R$ {estatisticas.totalGasto.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Guia de Anúncios */}
          <Card 
            className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 border-pink-500/20 hover:border-pink-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/anuncios/guia')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-pink-500/20 p-3 rounded-xl group-hover:bg-pink-500/30 transition-colors">
                  <Target className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Guia</CardTitle>
                  <CardDescription className="text-gray-400">
                    Aprenda a anunciar
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Dicas e melhores práticas para criar anúncios eficazes.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Target className="w-4 h-4" />
                <span>Maximize seu ROI</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Banner Premium (se usuário for free) */}
        {usuario.plano === 'free' && (
          <Card className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 border-0">
            <CardContent className="py-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    📢 Anuncie Mais com Premium
                  </h3>
                  <p className="text-purple-100 mb-4">
                    Crie até 50 anúncios ativos e economize 20% no CPC!
                  </p>
                  <ul className="space-y-2 text-sm text-purple-100">
                    <li>✓ Até 50 anúncios ativos (vs 5 no Free)</li>
                    <li>✓ 20% de desconto no CPC</li>
                    <li>✓ Bônus de crédito mensal</li>
                    <li>✓ Prioridade de aprovação</li>
                    <li>✓ Relatórios avançados de performance</li>
                  </ul>
                </div>
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8"
                  onClick={() => router.push('/upgrade')}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Fazer Upgrade
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
