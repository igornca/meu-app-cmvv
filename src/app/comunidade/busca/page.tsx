'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Users,
  FileText,
  ChefHat,
  Wrench,
  Hash,
  ArrowLeft,
  Filter
} from 'lucide-react';
import PostCard from '@/components/social/PostCard';
import { Post, Usuario, Servico, ReceitaShare } from '@/lib/social-types';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

// Mock data - será substituído por dados do Supabase
const mockUsuarios: Usuario[] = [
  {
    id: '1',
    nome: 'João Silva',
    handle: 'joao.chef',
    bio: 'Chef de cozinha especializado em culinária brasileira',
    foto: '',
    cidade: 'São Paulo',
    segmento: 'Restaurante',
    plano: 'Pro',
    seguidores_count: 1250,
    seguindo_count: 340,
    posts_count: 89,
    reputacao: 4.8,
    criado_em: new Date().toISOString()
  },
  {
    id: '2',
    nome: 'Maria Santos',
    handle: 'maria.bistro',
    bio: 'Proprietária do Bistrô Maria',
    foto: '',
    cidade: 'Rio de Janeiro',
    segmento: 'Bistrô',
    plano: 'Ultra',
    seguidores_count: 2100,
    seguindo_count: 450,
    posts_count: 156,
    reputacao: 4.9,
    criado_em: new Date().toISOString()
  }
];

const mockPosts: Post[] = [
  {
    id: '1',
    autor_id: '1',
    tipo: 'texto',
    corpo: 'Dica rápida: sempre teste o ponto de cozimento dos alimentos...',
    tags: ['dicas', 'cozinha'],
    hashtags: ['Dicas', 'Cozinha'],
    visibilidade: 'publico',
    slug: 'dica-ponto-cozimento-1',
    criado_em: new Date(Date.now() - 3600000).toISOString(),
    autor: mockUsuarios[0],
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
    descricao: 'Ajudo restaurantes a otimizar seus cardápios',
    fotos: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400'],
    cidade: 'São Paulo',
    preco_referencia: 150,
    contato: 'contato@joao.chef.com',
    tags: ['consultoria', 'cardapio'],
    status: 'ativo',
    criado_em: new Date().toISOString(),
    anunciante: mockUsuarios[0]
  }
];

const mockReceitas: ReceitaShare[] = [
  {
    id: '1',
    autor_id: '1',
    nome: 'Risoto de Cogumelos',
    categoria: 'Italiana',
    porcoes: 4,
    ingredientes: ['Arroz arbóreo 300g', 'Cogumelos variados 400g'],
    preparo: 'Refogue os cogumelos, adicione o arroz...',
    custo_por_porcao: 12.50,
    foto: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
    tags: ['risoto', 'cogumelos'],
    criado_em: new Date().toISOString(),
    autor: mockUsuarios[0]
  }
];

export default function BuscaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState('todos');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({
    usuarios: [] as Usuario[],
    posts: [] as Post[],
    servicos: [] as Servico[],
    receitas: [] as ReceitaShare[]
  });

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      // TODO: Implementar busca real no Supabase
      // Por enquanto usa mock data filtrada
      const filteredUsuarios = mockUsuarios.filter(u =>
        u.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.bio?.toLowerCase().includes(searchQuery.toLowerCase())
      );

      const filteredPosts = mockPosts.filter(p =>
        p.corpo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.hashtags.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      const filteredServicos = mockServicos.filter(s =>
        s.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.descricao?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      const filteredReceitas = mockReceitas.filter(r =>
        r.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      setResults({
        usuarios: filteredUsuarios,
        posts: filteredPosts,
        servicos: filteredServicos,
        receitas: filteredReceitas
      });
    } catch (error) {
      console.error('Erro na busca:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/comunidade/busca?q=${encodeURIComponent(query)}`);
      performSearch(query);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const renderUsuarios = () => (
    <div className="space-y-4">
      {results.usuarios.map((usuario) => (
        <Card key={usuario.id}>
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Link href={`/u/@${usuario.handle}`}>
                <Avatar className="w-12 h-12">
                  <AvatarImage src={usuario.foto} />
                  <AvatarFallback>
                    {usuario.nome.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </Link>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Link
                    href={`/u/@${usuario.handle}`}
                    className="font-semibold hover:underline"
                  >
                    {usuario.nome}
                  </Link>
                  <span className="text-gray-500">@{usuario.handle}</span>
                  {usuario.plano !== 'Básico' && (
                    <Badge variant="secondary" className="text-xs">
                      {usuario.plano}
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {usuario.bio}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span>{usuario.seguidores_count} seguidores</span>
                  <span>{usuario.posts_count} posts</span>
                  <span>{usuario.cidade}</span>
                  <Badge variant="outline" className="text-xs">
                    {usuario.segmento}
                  </Badge>
                </div>

                <Button size="sm" variant="outline">
                  Seguir
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderPosts = () => (
    <div className="space-y-4">
      {results.posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={() => {}}
          onComment={() => {}}
          onRepost={() => {}}
          onSave={() => {}}
          onShare={() => {}}
        />
      ))}
    </div>
  );

  const renderServicos = () => (
    <div className="space-y-4">
      {results.servicos.map((servico) => (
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
                  por {servico.anunciante?.nome} • {servico.cidade}
                </p>
                <p className="text-sm mt-2">{servico.descricao}</p>
                <div className="flex gap-2 mt-2">
                  {servico.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2">
                  {servico.preco_referencia && (
                    <Badge>R$ {servico.preco_referencia}</Badge>
                  )}
                  <Button size="sm" variant="outline">
                    <Wrench className="w-4 h-4 mr-2" />
                    Contatar
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderReceitas = () => (
    <div className="space-y-4">
      {results.receitas.map((receita) => (
        <Card key={receita.id}>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <img
                src={receita.foto}
                alt={receita.nome}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{receita.nome}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  por {receita.autor?.nome} • {receita.porcoes} porções • {receita.categoria}
                </p>
                <div className="flex gap-2 mt-2">
                  {receita.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2">
                  {receita.custo_por_porcao && (
                    <Badge>R$ {receita.custo_por_porcao}/porção</Badge>
                  )}
                  <Button size="sm" variant="outline">
                    <ChefHat className="w-4 h-4 mr-2" />
                    Ver Receita
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const getTotalResults = () => {
    return results.usuarios.length + results.posts.length + results.servicos.length + results.receitas.length;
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
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Busca
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Encontre pessoas, posts e conteúdo
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch} disabled={!query.trim()}>
                Buscar
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {query && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">
              Resultados para "{query}"
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {loading ? 'Buscando...' : `${getTotalResults()} resultados encontrados`}
            </p>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="todos">
              Todos ({getTotalResults()})
            </TabsTrigger>
            <TabsTrigger value="pessoas">
              Pessoas ({results.usuarios.length})
            </TabsTrigger>
            <TabsTrigger value="posts">
              Posts ({results.posts.length})
            </TabsTrigger>
            <TabsTrigger value="servicos">
              Serviços ({results.servicos.length})
            </TabsTrigger>
            <TabsTrigger value="receitas">
              Receitas ({results.receitas.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="space-y-6 mt-6">
            {results.usuarios.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Pessoas
                </h3>
                {renderUsuarios()}
              </div>
            )}

            {results.posts.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Posts
                </h3>
                {renderPosts()}
              </div>
            )}

            {results.servicos.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  Serviços
                </h3>
                {renderServicos()}
              </div>
            )}

            {results.receitas.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <ChefHat className="w-5 h-5" />
                  Receitas
                </h3>
                {renderReceitas()}
              </div>
            )}

            {!loading && getTotalResults() === 0 && query && (
              <Card>
                <CardContent className="py-12 text-center">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">Nenhum resultado encontrado</p>
                  <p className="text-sm text-gray-400">
                    Tente usar termos diferentes ou verifique a ortografia
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pessoas" className="mt-6">
            {renderUsuarios()}
          </TabsContent>

          <TabsContent value="posts" className="mt-6">
            {renderPosts()}
          </TabsContent>

          <TabsContent value="servicos" className="mt-6">
            {renderServicos()}
          </TabsContent>

          <TabsContent value="receitas" className="mt-6">
            {renderReceitas()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}