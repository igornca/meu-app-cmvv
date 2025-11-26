'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  MapPin,
  Link as LinkIcon,
  Calendar,
  Users,
  UserPlus,
  Share,
  Settings,
  ArrowLeft,
  ExternalLink,
  ChefHat,
  Wrench,
  MessageSquare
} from 'lucide-react';
import PostCard from '@/components/social/PostCard';
import { Usuario, Post, Servico, PerfilLink } from '@/lib/social-types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Mock data - será substituído por dados do Supabase
const mockUsuario: Usuario = {
  id: '1',
  nome: 'João Silva',
  handle: 'joao.chef',
  bio: 'Chef de cozinha especializado em culinária brasileira. Apaixonado por ingredientes frescos e técnicas tradicionais. Compartilho dicas, receitas e experiências do dia a dia na cozinha.',
  foto: '',
  cidade: 'São Paulo',
  segmento: 'Restaurante',
  plano: 'Pro',
  seguidores_count: 1250,
  seguindo_count: 340,
  posts_count: 89,
  reputacao: 4.8,
  criado_em: '2023-01-15T10:00:00Z'
};

const mockLinks: PerfilLink[] = [
  {
    id: '1',
    usuario_id: '1',
    label: 'Site do Restaurante',
    url: 'https://restaurantejoao.com',
    criado_em: new Date().toISOString()
  },
  {
    id: '2',
    usuario_id: '1',
    label: 'Instagram',
    url: 'https://instagram.com/joao.chef',
    criado_em: new Date().toISOString()
  }
];

const mockPosts: Post[] = [
  {
    id: '1',
    autor_id: '1',
    tipo: 'texto',
    corpo: 'Dica rápida: sempre teste o ponto de cozimento dos alimentos. Uma diferença de 1-2 minutos pode mudar completamente o resultado final!',
    tags: ['dicas', 'cozinha'],
    hashtags: ['Dicas', 'Cozinha'],
    visibilidade: 'publico',
    slug: 'dica-ponto-cozimento-1',
    criado_em: new Date(Date.now() - 3600000).toISOString(),
    autor: mockUsuario,
    reacoes_count: 12,
    comentarios_count: 5,
    reposts_count: 3
  }
];

const mockServicos: Servico[] = [
  {
    id: '1',
    anunciante_id: '1',
    titulo: 'Consultoria em Cardápio',
    descricao: 'Ajudo restaurantes a otimizar seus cardápios para aumentar lucratividade e satisfação dos clientes.',
    fotos: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400'],
    cidade: 'São Paulo',
    preco_referencia: 150,
    contato: 'contato@joao.chef.com',
    tags: ['consultoria', 'cardapio', 'otimizacao'],
    status: 'ativo',
    criado_em: new Date().toISOString(),
    anunciante: mockUsuario
  }
];

interface PerfilPageProps {
  params: {
    handle: string;
  };
}

export default function PerfilPage({ params }: PerfilPageProps) {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [links, setLinks] = useState<PerfilLink[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');

  useEffect(() => {
    // TODO: Carregar dados do usuário do Supabase
    loadUserData(params.handle);
  }, [params.handle]);

  const loadUserData = async (handle: string) => {
    // Mock loading - será substituído por chamada real
    setUsuario(mockUsuario);
    setPosts(mockPosts);
    setServicos(mockServicos);
    setLinks(mockLinks);
    // TODO: Verificar se usuário atual está seguindo
    setIsFollowing(false);
  };

  const handleFollow = async () => {
    // TODO: Implementar follow/unfollow via Supabase
    setIsFollowing(!isFollowing);
    if (usuario) {
      setUsuario({
        ...usuario,
        seguidores_count: usuario.seguidores_count + (isFollowing ? -1 : 1)
      });
    }
  };

  const handleShare = () => {
    // TODO: Implementar modal de compartilhamento
    const url = `${window.location.origin}/u/@${usuario?.handle}`;
    navigator.clipboard.writeText(url);
    // TODO: Mostrar toast de sucesso
  };

  if (!usuario) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando perfil...</p>
        </div>
      </div>
    );
  }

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
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Perfil
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  @{usuario.handle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Perfil Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar e Info Básica */}
              <div className="flex flex-col items-center md:items-start">
                <Avatar className="w-24 h-24 md:w-32 md:h-32">
                  <AvatarImage src={usuario.foto} />
                  <AvatarFallback className="text-2xl">
                    {usuario.nome.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="mt-4 text-center md:text-left">
                  <h1 className="text-2xl font-bold">{usuario.nome}</h1>
                  <p className="text-gray-500">@{usuario.handle}</p>
                  {usuario.plano !== 'Básico' && (
                    <Badge className="mt-2">{usuario.plano}</Badge>
                  )}
                </div>
              </div>

              {/* Stats e Ações */}
              <div className="flex-1">
                <div className="flex justify-center md:justify-start gap-6 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{usuario.posts_count}</div>
                    <div className="text-sm text-gray-500">Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{usuario.seguidores_count}</div>
                    <div className="text-sm text-gray-500">Seguidores</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{usuario.seguindo_count}</div>
                    <div className="text-sm text-gray-500">Seguindo</div>
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <Button
                    onClick={handleFollow}
                    variant={isFollowing ? "outline" : "default"}
                    className="flex-1"
                  >
                    {isFollowing ? (
                      <>
                        <Users className="w-4 h-4 mr-2" />
                        Seguindo
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Seguir
                      </>
                    )}
                  </Button>
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                </div>

                {/* Bio e Localização */}
                <div className="space-y-2">
                  {usuario.bio && (
                    <p className="text-gray-900 dark:text-gray-100">{usuario.bio}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {usuario.cidade && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {usuario.cidade}
                      </div>
                    )}
                    {usuario.segmento && (
                      <Badge variant="outline">{usuario.segmento}</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    Entrou em {formatDistanceToNow(new Date(usuario.criado_em), {
                      locale: ptBR,
                      addSuffix: true
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Links */}
            {links.length > 0 && (
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold mb-3">Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <LinkIcon className="w-4 h-4 text-blue-500" />
                      <div>
                        <div className="font-medium">{link.label}</div>
                        <div className="text-sm text-gray-500 truncate">{link.url}</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 ml-auto" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabs de Conteúdo */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="servicos">Serviços</TabsTrigger>
            <TabsTrigger value="conexoes">Conexões</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-4 mt-6">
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
                  <p className="text-gray-500">Nenhum post ainda.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="servicos" className="space-y-4 mt-6">
            {servicos.length > 0 ? (
              servicos.map((servico) => (
                <Card key={servico.id}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={servico.fotos[0]}
                        alt={servico.titulo}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{servico.titulo}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {servico.cidade} • {servico.preco_referencia ? `R$ ${servico.preco_referencia}` : 'Preço sob consulta'}
                        </p>
                        <p className="text-sm mt-2">{servico.descricao}</p>
                        <div className="flex gap-2 mt-2">
                          {servico.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button size="sm" className="mt-2" variant="outline">
                          <Wrench className="w-4 h-4 mr-2" />
                          Contatar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500">Nenhum serviço oferecido.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="conexoes" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Seguidores</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 text-center py-8">
                  {usuario.seguidores_count} seguidores
                </p>
                {/* TODO: Listar seguidores */}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Seguindo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 text-center py-8">
                  Seguindo {usuario.seguindo_count} pessoas
                </p>
                {/* TODO: Listar seguindo */}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}