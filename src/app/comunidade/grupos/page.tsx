'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  Plus,
  Search,
  Settings,
  Crown,
  Shield,
  User,
  MessageSquare,
  ArrowLeft,
  Lock,
  Globe
} from 'lucide-react';
import PostCard from '@/components/social/PostCard';
import { Grupo, Post, TopicoForum, Usuario } from '@/lib/social-types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Mock data - será substituído por dados do Supabase
const mockGrupos: Grupo[] = [
  {
    id: '1',
    nome: 'Chefs de São Paulo',
    descricao: 'Comunidade de chefs e profissionais da gastronomia paulistana',
    regras: 'Respeito mútuo e compartilhamento de conhecimento',
    tipo: 'publico',
    owner_id: '1',
    members_count: 245,
    hashtags: ['SP', 'Chef', 'Gastronomia'],
    criado_em: new Date().toISOString(),
    owner: {
      id: '1',
      nome: 'João Silva',
      handle: 'joao.chef'
    },
    is_member: true,
    user_role: 'owner'
  },
  {
    id: '2',
    nome: 'Otimização de CMV',
    descricao: 'Grupo focado em estratégias para reduzir custos e aumentar margem',
    regras: 'Discussões construtivas sobre gestão financeira',
    tipo: 'premium',
    owner_id: '2',
    members_count: 89,
    hashtags: ['CMV', 'Gestao', 'Lucro'],
    criado_em: new Date().toISOString(),
    owner: {
      id: '2',
      nome: 'Maria Santos',
      handle: 'maria.gestao'
    },
    is_member: false,
    user_role: null
  }
];

const mockPosts: Post[] = [
  {
    id: '1',
    autor_id: '1',
    tipo: 'texto',
    corpo: 'Compartilhando uma técnica que aprendi recentemente para reduzir waste na cozinha...',
    tags: ['waste', 'sustentabilidade'],
    hashtags: ['Waste', 'Sustentabilidade'],
    visibilidade: 'publico',
    slug: 'tecnica-waste-1',
    criado_em: new Date(Date.now() - 3600000).toISOString(),
    autor: {
      id: '1',
      nome: 'João Silva',
      handle: 'joao.chef'
    },
    reacoes_count: 8,
    comentarios_count: 3,
    reposts_count: 1
  }
];

const mockTopicos: TopicoForum[] = [
  {
    id: '1',
    grupo_id: '1',
    autor_id: '1',
    titulo: 'Como vocês lidam com fornecedores difíceis?',
    corpo: 'Tenho tido problemas com um fornecedor que atrasa entregas constantemente...',
    tags: ['fornecedores', 'logistica'],
    fixado: true,
    criado_em: new Date(Date.now() - 86400000).toISOString(),
    autor: {
      id: '1',
      nome: 'João Silva',
      handle: 'joao.chef'
    },
    grupo: mockGrupos[0],
    respostas_count: 12
  }
];

export default function GruposPage() {
  const router = useRouter();
  const [grupos, setGrupos] = useState<Grupo[]>(mockGrupos);
  const [selectedGrupo, setSelectedGrupo] = useState<Grupo | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [topicos, setTopicos] = useState<TopicoForum[]>([]);
  const [activeTab, setActiveTab] = useState('feed');

  useEffect(() => {
    // TODO: Carregar grupos do Supabase
    loadGrupos();
  }, []);

  const loadGrupos = () => {
    // Mock loading
    setGrupos(mockGrupos);
  };

  const handleJoinGroup = async (grupoId: string) => {
    // TODO: Implementar entrada/saída do grupo via Supabase
    setGrupos(grupos.map(g =>
      g.id === grupoId
        ? { ...g, is_member: !g.is_member, members_count: g.members_count + (g.is_member ? -1 : 1) }
        : g
    ));
  };

  const getRoleIcon = (role?: string) => {
    switch (role) {
      case 'owner': return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'mod': return <Shield className="w-4 h-4 text-blue-500" />;
      default: return <User className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'publico': return <Globe className="w-4 h-4 text-green-500" />;
      case 'privado': return <Lock className="w-4 h-4 text-red-500" />;
      case 'premium': return <Crown className="w-4 h-4 text-purple-500" />;
      default: return null;
    }
  };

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
                onClick={() => router.push('/comunidade/feed')}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Grupos
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Conecte-se com comunidades
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Search className="w-4 h-4" />
                Buscar
              </Button>
              <Button className="gap-2 bg-gradient-to-r from-blue-500 to-green-500">
                <Plus className="w-4 h-4" />
                Criar Grupo
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {!selectedGrupo ? (
          /* Lista de Grupos */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grupos.map((grupo) => (
              <Card key={grupo.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src="" />
                        <AvatarFallback>
                          {grupo.nome.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{grupo.nome}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          {getTipoIcon(grupo.tipo)}
                          <span className="capitalize">{grupo.tipo}</span>
                        </div>
                      </div>
                    </div>
                    {grupo.user_role && getRoleIcon(grupo.user_role)}
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {grupo.descricao}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {grupo.hashtags.slice(0, 3).map((hashtag) => (
                      <Badge key={hashtag} variant="outline" className="text-xs">
                        #{hashtag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{grupo.members_count} membros</span>
                    <span>por {grupo.owner?.nome}</span>
                  </div>

                  <Button
                    onClick={() => handleJoinGroup(grupo.id)}
                    variant={grupo.is_member ? "outline" : "default"}
                    className="w-full"
                  >
                    {grupo.is_member ? 'Sair do Grupo' : 'Entrar no Grupo'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Detalhes do Grupo */
          <div className="space-y-6">
            {/* Header do Grupo */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src="" />
                      <AvatarFallback className="text-xl">
                        {selectedGrupo.nome.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h1 className="text-2xl font-bold">{selectedGrupo.nome}</h1>
                        {getTipoIcon(selectedGrupo.tipo)}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        {selectedGrupo.descricao}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{selectedGrupo.members_count} membros</span>
                        <span>Criado por {selectedGrupo.owner?.nome}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Settings className="w-4 h-4 mr-2" />
                      Gerenciar
                    </Button>
                    <Button onClick={() => setSelectedGrupo(null)}>
                      Voltar
                    </Button>
                  </div>
                </div>

                {selectedGrupo.regras && (
                  <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h3 className="font-semibold mb-2">Regras do Grupo</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedGrupo.regras}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tabs do Grupo */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="feed">Feed</TabsTrigger>
                <TabsTrigger value="forum">Fórum</TabsTrigger>
                <TabsTrigger value="membros">Membros</TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Posts do Grupo</h2>
                  <Button>Criar Post</Button>
                </div>

                {posts.length > 0 ? (
                  posts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onLike={() => {}}
                      onComment={() => {}}
                      onRepost={() => {}}
                      onSave={() => {}}
                      onShare={() => {}}
                    />
                  ))
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-gray-500">Nenhum post no grupo ainda.</p>
                      <Button className="mt-4">Criar primeiro post</Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="forum" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Discussões</h2>
                  <Button>Criar Tópico</Button>
                </div>

                {topicos.length > 0 ? (
                  topicos.map((topico) => (
                    <Card key={topico.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {topico.fixado && (
                                <Badge variant="secondary">Fixado</Badge>
                              )}
                              <span className="text-sm text-gray-500">
                                por {topico.autor?.nome}
                              </span>
                            </div>
                            <h3 className="font-semibold text-lg mb-2">
                              {topico.titulo}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                              {topico.corpo}
                            </p>
                            <div className="flex gap-2 mt-2">
                              {topico.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="text-right text-sm text-gray-500">
                            <div>{topico.respostas_count} respostas</div>
                            <div>há 1 dia</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-gray-500">Nenhum tópico criado ainda.</p>
                      <Button className="mt-4">Criar primeiro tópico</Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="membros" className="space-y-4">
                <h2 className="text-xl font-semibold">Membros do Grupo</h2>

                <Card>
                  <CardContent className="py-8 text-center">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {selectedGrupo.members_count} membros
                    </p>
                    {/* TODO: Listar membros */}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
}