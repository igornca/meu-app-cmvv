"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  ShoppingBag, 
  GraduationCap, 
  Megaphone,
  TrendingUp,
  MessageSquare,
  Hash,
  UsersRound,
  Mail,
  Trophy,
  Settings,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { getUsuarioAtual, seedCommunityData } from '@/lib/community-storage';
import { Usuario } from '@/lib/types-community';

export default function ComunidadePage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    // Seed dados se necessário
    let user = getUsuarioAtual();
    if (!user) {
      seedCommunityData();
      user = getUsuarioAtual();
    }
    setUsuario(user);
  }, []);

  const isPremium = usuario?.plano.includes('premium');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Comunidade Gastronômica
                </h1>
                <p className="text-sm text-slate-400">
                  Conecte-se, aprenda e cresça com outros profissionais
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {usuario && (
                <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-bold">
                    {usuario.nome.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{usuario.nome}</p>
                    <p className="text-xs text-slate-400">
                      {isPremium ? '⭐ Premium' : 'Free'}
                    </p>
                  </div>
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/')}
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Voltar ao App
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Banner Premium */}
        {!isPremium && (
          <Card className="mb-8 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Sparkles className="w-12 h-12 text-white" />
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      Desbloqueie Todo o Potencial!
                    </h3>
                    <p className="text-white/90">
                      Upgrade para Premium e tenha acesso completo a cursos, marketplace com taxas reduzidas, 
                      relatórios avançados e muito mais!
                    </p>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="bg-white text-orange-600 hover:bg-slate-100"
                  onClick={() => router.push('/comunidade/configuracoes')}
                >
                  Fazer Upgrade
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Grid de Funcionalidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Comunidade */}
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="bg-blue-500/20 p-3 rounded-lg group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <CardTitle className="text-white">Feed Social</CardTitle>
              <CardDescription className="text-slate-400">
                Compartilhe dicas, receitas e experiências
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => router.push('/comunidade/feed')}
              >
                Acessar Feed
              </Button>
            </CardContent>
          </Card>

          {/* Explorar */}
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="bg-green-500/20 p-3 rounded-lg group-hover:scale-110 transition-transform">
                  <Hash className="w-6 h-6 text-green-400" />
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-green-400 transition-colors" />
              </div>
              <CardTitle className="text-white">Explorar</CardTitle>
              <CardDescription className="text-slate-400">
                Descubra hashtags, tendências e conteúdos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => router.push('/comunidade/explorar')}
              >
                Explorar Agora
              </Button>
            </CardContent>
          </Card>

          {/* Grupos */}
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="bg-purple-500/20 p-3 rounded-lg group-hover:scale-110 transition-transform">
                  <UsersRound className="w-6 h-6 text-purple-400" />
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-purple-400 transition-colors" />
              </div>
              <CardTitle className="text-white">Grupos</CardTitle>
              <CardDescription className="text-slate-400">
                Participe de comunidades especializadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700"
                onClick={() => router.push('/comunidade/grupos')}
              >
                Ver Grupos
              </Button>
            </CardContent>
          </Card>

          {/* Ranking */}
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="bg-yellow-500/20 p-3 rounded-lg group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-yellow-400 transition-colors" />
              </div>
              <CardTitle className="text-white">Ranking</CardTitle>
              <CardDescription className="text-slate-400">
                Veja os chefs mais eficientes da sua região
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full bg-yellow-600 hover:bg-yellow-700"
                onClick={() => router.push('/comunidade/ranking')}
              >
                Ver Ranking
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Marketplace, Educação e Anúncios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Marketplace */}
          <Card className="bg-gradient-to-br from-emerald-900/50 to-teal-900/50 border-emerald-700">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-emerald-500/20 p-3 rounded-lg">
                  <ShoppingBag className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl">Marketplace</CardTitle>
                  <CardDescription className="text-emerald-300">
                    Compre e venda insumos e equipamentos
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                onClick={() => router.push('/comunidade/marketplace')}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Descobrir Produtos
              </Button>
              <Button 
                variant="outline"
                className="w-full border-emerald-600 text-emerald-300 hover:bg-emerald-900/50"
                onClick={() => router.push('/comunidade/marketplace/painel')}
              >
                Meu Painel de Vendas
              </Button>
            </CardContent>
          </Card>

          {/* Educação */}
          <Card className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border-indigo-700">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500/20 p-3 rounded-lg">
                  <GraduationCap className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl">Academia</CardTitle>
                  <CardDescription className="text-indigo-300">
                    Cursos profissionais de gastronomia
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full bg-indigo-600 hover:bg-indigo-700"
                onClick={() => router.push('/comunidade/educacao')}
              >
                <GraduationCap className="w-4 h-4 mr-2" />
                Ver Catálogo
              </Button>
              <Button 
                variant="outline"
                className="w-full border-indigo-600 text-indigo-300 hover:bg-indigo-900/50"
                onClick={() => router.push('/comunidade/educacao/meus-cursos')}
              >
                Meu Aprendizado
              </Button>
            </CardContent>
          </Card>

          {/* Anúncios */}
          <Card className="bg-gradient-to-br from-rose-900/50 to-pink-900/50 border-rose-700">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-rose-500/20 p-3 rounded-lg">
                  <Megaphone className="w-8 h-8 text-rose-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl">Anúncios</CardTitle>
                  <CardDescription className="text-rose-300">
                    Promova seus produtos e serviços
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full bg-rose-600 hover:bg-rose-700"
                onClick={() => router.push('/comunidade/anuncios/criar')}
              >
                <Megaphone className="w-4 h-4 mr-2" />
                Criar Anúncio
              </Button>
              <Button 
                variant="outline"
                className="w-full border-rose-600 text-rose-300 hover:bg-rose-900/50"
                onClick={() => router.push('/comunidade/anuncios')}
              >
                Meus Anúncios
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Estatísticas Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">1.2k+</p>
                  <p className="text-xs text-slate-400">Membros Ativos</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-500/20 p-2 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">3.4k+</p>
                  <p className="text-xs text-slate-400">Posts Publicados</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-purple-500/20 p-2 rounded-lg">
                  <ShoppingBag className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">850+</p>
                  <p className="text-xs text-slate-400">Produtos no Market</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500/20 p-2 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">45+</p>
                  <p className="text-xs text-slate-400">Cursos Disponíveis</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
