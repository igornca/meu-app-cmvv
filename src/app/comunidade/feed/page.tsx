'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Home,
  Users,
  Search,
  Bell,
  MessageSquare,
  Settings,
  Plus,
  TrendingUp,
  Hash,
  UserPlus,
  ArrowLeft
} from 'lucide-react';
import PostCard from '@/components/social/PostCard';
import { Post, Usuario, FeedFilter } from '@/lib/social-types';
import { getPosts, toggleReacao, getReacoesCount, toggleSeguir } from '@/lib/supabase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Mock data - será substituído por dados reais quando Supabase estiver configurado
const mockUsuario: Usuario = {
  id: '1',
  nome: 'João Silva',
  handle: 'joao.chef',
  bio: 'Chef de cozinha especializado em culinária brasileira',
  foto: '',
  cidade: 'São Paulo',
  plano: 'Pro',
  segmentos: ['Restaurante'],
  links_externos: [],
  seguidores_count: 1250,
  seguindo_count: 340,
  verificado_bool: false,
  criado_em: new Date().toISOString()
};

const mockPosts: Post[] = [
  {
    id: '1',
    autor_id: '1',
    tipo: 'texto',
    corpo: 'Acabei de descobrir uma técnica incrível para reduzir o CMV em 15%! Compartilhando com a comunidade: foque na padronização dos cortes e no controle de porções. Quem já implementou isso, quais foram os resultados?',
    tags: ['CMV', 'gestao', 'dicas'],
    hashtags: ['CMV', 'Gestao', 'Restaurante'],
    visibilidade: 'publica',
    midias: [],
    criado_em: new Date(Date.now() - 3600000).toISOString(),
    autor: mockUsuario,
    reacoes_count: 12,
    comentarios_count: 5,
    reposts_count: 3,
    user_reacao: 'like'
  },
  {
    id: '2',
    autor_id: '2',
    tipo: 'foto',
    titulo: 'Novo cardápio de verão',
    corpo: 'Apresentando nosso novo cardápio de verão! Foco em ingredientes frescos e sazonais.',
    midias: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400'],
    tags: ['cardapio', 'verao', 'inovacao'],
    hashtags: ['Cardapio', 'Verao', 'Inovacao'],
    visibilidade: 'publica',
    criado_em: new Date(Date.now() - 7200000).toISOString(),
    autor: {
      id: '2',
      nome: 'Maria Santos',
      handle: 'maria.bistro',
      bio: 'Proprietária do Bistrô Maria',
      foto: '',
      cidade: 'Rio de Janeiro',
      plano: 'Ultra',
      segmentos: ['Bistrô'],
      links_externos: [],
      seguidores_count: 2100,
      seguindo_count: 450,
      verificado_bool: false,
      criado_em: new Date().toISOString()
    },
    reacoes_count: 28,
    comentarios_count: 12,
    reposts_count: 8
  }
];

const mockTrending = [
  { hashtag: 'CMV', count: 1250 },
  { hashtag: 'Cardapio', count: 890 },
  { hashtag: 'Fornecedores', count: 675 },
  { hashtag: 'Inovacao', count: 543 },
  { hashtag: 'Sustentabilidade', count: 432 }
];

const mockSugestoes = [
  {
    id: '3',
    nome: 'Carlos Oliveira',
    handle: 'carlos.pizza',
    bio: 'Especialista em pizzas artesanais',
    foto: '',
    segmentos: ['Pizzaria']
  },
  {
    id: '4',
    nome: 'Ana Costa',
    handle: 'ana.cafe',
    bio: 'Barista e proprietária de cafeteria',
    foto: '',
    segmentos: ['Cafeteria']
  }
];

export default function FeedPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FeedFilter>({ type: 'todos' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPosts();
  }, [filter]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      // TODO: Quando Supabase estiver configurado, usar:
      // const data = await getPosts(20, 0, { type: filter.type });
      // setPosts(data);

      // Por enquanto, usar mock data
      setPosts(mockPosts);
    } catch (error) {
      console.error('Erro ao carregar posts:', error);
      // Fallback para mock data
      setPosts(mockPosts);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      // TODO: Quando Supabase estiver configurado:
      // await toggleReacao(postId, 'user-id', 'like');
      // Recarregar posts ou atualizar localmente

      console.log('Like post:', postId);
    } catch (error) {
      console.error('Erro ao curtir post:', error);
    }
  };

  const handleComment = (postId: string) => {
    // TODO: Implementar modal de comentários
    console.log('Comment on post:', postId);
  };

  const handleRepost = (postId: string) => {
    // TODO: Implementar repost
    console.log('Repost post:', postId);
  };

  const handleSave = (postId: string) => {
    // TODO: Implementar salvar
    console.log('Save post:', postId);
  };

  const handleShare = (postId: string) => {
    // TODO: Implementar compartilhar
    console.log('Share post:', postId);
  };

  const filteredPosts = posts.filter(post => {
    if (filter.type === 'seguindo') {
      // TODO: Filtrar posts de quem segue
      return true;
    }
    if (filter.type === 'grupos') {
      // TODO: Filtrar posts de grupos
      return true;
    }
    if (filter.type === 'hashtags' && filter.hashtag) {
      return post.hashtags.includes(filter.hashtag);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/comunidade-hub')}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
                  <Home className=\"w-6 h-6 text-white\" />
                </div>
                <div>
                  <h1 className=\"text-xl font-bold text-gray-900 dark:text-white\">
                    Feed da Comunidade
                  </h1>
                  <p className=\"text-sm text-gray-600 dark:text-gray-400\">
                    Conecte-se com outros profissionais
                  </p>
                </div>
              </div>
            </div>

            <div className=\"flex items-center gap-2\">
              <div className=\"relative\">
                <Search className=\"w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400\" />
                <Input
                  placeholder=\"Buscar posts, pessoas...\"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className=\"pl-10 w-64\"
                />
              </div>
              <Button variant=\"outline\" size=\"sm\" className=\"gap-2\">
                <Bell className=\"w-4 h-4\" />
              </Button>
              <Button variant=\"outline\" size=\"sm\" className=\"gap-2\">
                <MessageSquare className=\"w-4 h-4\" />
              </Button>
              <Button variant=\"outline\" size=\"sm\" className=\"gap-2\">
                <Settings className=\"w-4 h-4\" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className=\"container mx-auto px-4 py-6\">
        <div className=\"grid grid-cols-1 lg:grid-cols-4 gap-6\">
          {/* Sidebar Esquerda */}
          <div className=\"lg:col-span-1\">
            <Card>
              <CardHeader>
                <CardTitle className=\"text-lg\">Navegação</CardTitle>
              </CardHeader>
              <CardContent className=\"space-y-2\">
                <Button
                  variant={filter.type === 'todos' ? 'default' : 'ghost'}
                  className=\"w-full justify-start gap-2\"
                  onClick={() => setFilter({ type: 'todos' })}
                >
                  <Home className=\"w-4 h-4\" />
                  Início
                </Button>
                <Button
                  variant={filter.type === 'seguindo' ? 'default' : 'ghost'}
                  className=\"w-full justify-start gap-2\"
                  onClick={() => setFilter({ type: 'seguindo' })}
                >
                  <Users className=\"w-4 h-4\" />
                  Seguindo
                </Button>
                <Button
                  variant={filter.type === 'grupos' ? 'default' : 'ghost'}
                  className=\"w-full justify-start gap-2\"
                  onClick={() => setFilter({ type: 'grupos' })}
                >
                  <Users className=\"w-4 h-4\" />
                  Meus Grupos
                </Button>
                <Button
                  variant=\"ghost\"
                  className=\"w-full justify-start gap-2\"
                  onClick={() => router.push('/comunidade/explorar')}
                >
                  <Search className=\"w-4 h-4\" />
                  Explorar
                </Button>
                <Button
                  variant=\"ghost\"
                  className=\"w-full justify-start gap-2\"
                  onClick={() => router.push('/comunidade/grupos')}
                >
                  <Users className=\"w-4 h-4\" />
                  Grupos
                </Button>
              </CardContent>
            </Card>

            {/* Criar Post */}
            <Card className=\"mt-4\">
              <CardContent className=\"pt-6\">
                <Button className=\"w-full gap-2 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600\">
                  <Plus className=\"w-4 h-4\" />
                  Criar Post
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Feed Central */}
          <div className=\"lg:col-span-2\">
            {/* Filtros */}
            <Card className=\"mb-4\">
              <CardContent className=\"pt-4\">
                <Tabs value={filter.type} onValueChange={(value) => setFilter({ type: value as any })}>
                  <TabsList className=\"grid w-full grid-cols-3\">
                    <TabsTrigger value=\"todos\">Todos</TabsTrigger>
                    <TabsTrigger value=\"seguindo\">Seguindo</TabsTrigger>
                    <TabsTrigger value=\"grupos\">Grupos</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>

            {/* Posts */}
            <div className=\"space-y-4\">
              {loading ? (
                <Card>
                  <CardContent className=\"py-12 text-center\">
                    <p className=\"text-gray-500\">Carregando posts...</p>
                  </CardContent>
                </Card>
              ) : (
                filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onComment={handleComment}
                    onRepost={handleRepost}
                    onSave={handleSave}
                    onShare={handleShare}
                  />
                ))
              )}
            </div>

            {!loading && filteredPosts.length === 0 && (
              <Card>
                <CardContent className=\"py-12 text-center\">
                  <p className=\"text-gray-500\">Nenhum post encontrado.</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Direita */}
          <div className=\"lg:col-span-1\">
            {/* Tendências */}
            <Card className=\"mb-4\">
              <CardHeader>
                <CardTitle className=\"text-lg flex items-center gap-2\">
                  <TrendingUp className=\"w-5 h-5\" />
                  Tendências
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className=\"space-y-3\">
                  {mockTrending.map((trend) => (
                    <div
                      key={trend.hashtag}
                      className=\"flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded\"
                      onClick={() => setFilter({ type: 'hashtags', hashtag: trend.hashtag })}
                    >
                      <div className=\"flex items-center gap-2\">
                        <Hash className=\"w-4 h-4 text-blue-500\" />
                        <span className=\"font-medium\">#{trend.hashtag}</span>
                      </div>
                      <span className=\"text-sm text-gray-500\">{trend.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quem Seguir */}
            <Card className=\"mb-4\">
              <CardHeader>
                <CardTitle className=\"text-lg flex items-center gap-2\">
                  <UserPlus className=\"w-5 h-5\" />
                  Quem Seguir
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className=\"space-y-4\">
                  {mockSugestoes.map((user) => (
                    <div key={user.id} className=\"flex items-start gap-3\">
                      <Avatar className=\"w-10 h-10\">
                        <AvatarImage src={user.foto} />
                        <AvatarFallback>
                          {user.nome.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className=\"flex-1\">
                        <Link
                          href={`/u/@${user.handle}`}
                          className=\"font-semibold hover:underline\"
                        >
                          {user.nome}
                        </Link>
                        <p className=\"text-sm text-gray-500\">@{user.handle}</p>
                        <p className=\"text-xs text-gray-600 dark:text-gray-400 mt-1\">
                          {user.bio}
                        </p>
                        <Button size=\"sm\" variant=\"outline\" className=\"mt-2\">
                          Seguir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}