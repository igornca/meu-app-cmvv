"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  MessageCircle, 
  Trophy, 
  Search, 
  TrendingUp,
  Hash,
  UserPlus,
  Bell,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { getPosts, getGrupos, getRanking, getUsuarioAtual, inicializarDadosPlataforma } from '@/lib/platform-storage';
import { Post, Grupo, RankingEficiencia } from '@/lib/platform-types';

export default function ComunidadeHub() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [ranking, setRanking] = useState<RankingEficiencia[]>([]);
  const [usuario, setUsuario] = useState(getUsuarioAtual());

  useEffect(() => {
    inicializarDadosPlataforma();
    setPosts(getPosts());
    setGrupos(getGrupos());
    setRanking(getRanking());
  }, []);

  const estatisticas = {
    totalPosts: posts.length,
    totalGrupos: grupos.length,
    totalMembros: 1247, // mock
    posicaoRanking: ranking.find(r => r.usuarioId === usuario.id)?.posicao || null,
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
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Comunidade Gastronômica</h1>
                  <p className="text-sm text-gray-400">Conecte-se com chefs e empreendedores</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Notificações</span>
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
                  <p className="text-sm text-gray-400">Posts Ativos</p>
                  <p className="text-2xl font-bold text-white">{estatisticas.totalPosts}</p>
                </div>
                <MessageCircle className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Grupos</p>
                  <p className="text-2xl font-bold text-white">{estatisticas.totalGrupos}</p>
                </div>
                <Users className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Membros Ativos</p>
                  <p className="text-2xl font-bold text-white">{estatisticas.totalMembros}</p>
                </div>
                <UserPlus className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Seu Ranking</p>
                  <p className="text-2xl font-bold text-white">
                    {estatisticas.posicaoRanking ? `#${estatisticas.posicaoRanking}` : '-'}
                  </p>
                </div>
                <Trophy className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navegação Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feed */}
          <Card 
            className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20 hover:border-blue-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/feed')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/20 p-3 rounded-xl group-hover:bg-blue-500/30 transition-colors">
                  <MessageCircle className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Feed</CardTitle>
                  <CardDescription className="text-gray-400">
                    Últimas postagens da comunidade
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Veja o que outros chefs estão compartilhando, tire dúvidas e compartilhe suas experiências.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span>{posts.length} posts ativos</span>
              </div>
            </CardContent>
          </Card>

          {/* Explorar */}
          <Card 
            className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20 hover:border-green-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/explorar')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-green-500/20 p-3 rounded-xl group-hover:bg-green-500/30 transition-colors">
                  <Search className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Explorar</CardTitle>
                  <CardDescription className="text-gray-400">
                    Busque por hashtags e tópicos
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Descubra conteúdos por hashtags como #CMV, #EngenhariaDeCardapio, #Fornecedores e mais.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Hash className="w-4 h-4" />
                <span>Trending: #CMV, #Pizza, #Hamburguer</span>
              </div>
            </CardContent>
          </Card>

          {/* Grupos */}
          <Card 
            className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/grupos')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-purple-500/20 p-3 rounded-xl group-hover:bg-purple-500/30 transition-colors">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Grupos</CardTitle>
                  <CardDescription className="text-gray-400">
                    Comunidades especializadas
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Participe de grupos por segmento: Churrasco, Poke, Drinks, Padaria e muito mais.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Users className="w-4 h-4" />
                <span>{grupos.length} grupos disponíveis</span>
              </div>
            </CardContent>
          </Card>

          {/* Mensagens */}
          <Card 
            className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border-cyan-500/20 hover:border-cyan-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/mensagens')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-cyan-500/20 p-3 rounded-xl group-hover:bg-cyan-500/30 transition-colors">
                  <MessageCircle className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Mensagens</CardTitle>
                  <CardDescription className="text-gray-400">
                    Conversas diretas
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Envie mensagens diretas para outros membros e compartilhe fichas técnicas.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <MessageCircle className="w-4 h-4" />
                <span>Nenhuma mensagem não lida</span>
              </div>
            </CardContent>
          </Card>

          {/* Ranking */}
          <Card 
            className="bg-gradient-to-br from-yellow-500/10 to-orange-600/10 border-yellow-500/20 hover:border-yellow-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/ranking')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500/20 p-3 rounded-xl group-hover:bg-yellow-500/30 transition-colors">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Ranking de Eficiência</CardTitle>
                  <CardDescription className="text-gray-400">
                    Gamificação e badges
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Veja sua posição no ranking de CMV por cidade e segmento. Ganhe badges exclusivos!
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Trophy className="w-4 h-4" />
                <span>
                  {estatisticas.posicaoRanking 
                    ? `Você está em #${estatisticas.posicaoRanking}` 
                    : 'Compartilhe seu CMV para participar'}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Configurações */}
          <Card 
            className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 border-pink-500/20 hover:border-pink-500/40 transition-all cursor-pointer group"
            onClick={() => router.push('/comunidade/configuracoes')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-pink-500/20 p-3 rounded-xl group-hover:bg-pink-500/30 transition-colors">
                  <Bell className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <CardTitle className="text-white">Configurações</CardTitle>
                  <CardDescription className="text-gray-400">
                    Preferências e notificações
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Configure suas preferências de notificações e privacidade na comunidade.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Bell className="w-4 h-4" />
                <span>Gerencie suas preferências</span>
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
                    🚀 Desbloqueie Recursos Premium
                  </h3>
                  <p className="text-purple-100 mb-4">
                    Acesse grupos exclusivos, posts ilimitados, badge verificado e muito mais!
                  </p>
                  <ul className="space-y-2 text-sm text-purple-100">
                    <li>✓ Posts e vídeos ilimitados</li>
                    <li>✓ Acesso a grupos Premium</li>
                    <li>✓ Badge verificado</li>
                    <li>✓ Prioridade de visibilidade</li>
                    <li>✓ Relatórios avançados</li>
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
