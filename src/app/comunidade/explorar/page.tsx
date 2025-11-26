'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  TrendingUp,
  Hash,
  Users,
  ChefHat,
  Wrench,
  ArrowLeft,
  Filter
} from 'lucide-react';
import PostCard from '@/components/social/PostCard';
import { Post, Usuario, Servico, ReceitaShare } from '@/lib/social-types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Mock data - será substituído por dados do Supabase
const mockTrendingHashtags = [
  { hashtag: 'CMV', count: 1250, trend: 'up' },
  { hashtag: 'Cardapio', count: 890, trend: 'up' },
  { hashtag: 'Fornecedores', count: 675, trend: 'down' },
  { hashtag: 'Inovacao', count: 543, trend: 'up' },
  { hashtag: 'Sustentabilidade', count: 432, trend: 'stable' }
];

const mockSugestoesPessoas = [
  {
    id: '3',
    nome: 'Carlos Oliveira',
    handle: 'carlos.pizza',
    bio: 'Especialista em pizzas artesanais',
    foto: '',
    segmento: 'Pizzaria',
    seguidores_count: 850
  },
  {
    id: '4',
    nome: 'Ana Costa',
    handle: 'ana.cafe',
    bio: 'Barista e proprietária de cafeteria',
    foto: '',
    segmento: 'Cafeteria',
    seguidores_count: 620
  }
];

const mockServicos = [
  {
    id: '1',
    anunciante_id: '1',
    titulo: 'Consultoria em Cardápio',
    descricao: 'Ajudo a otimizar seu cardápio para aumentar lucratividade',
    fotos: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400'],
    cidade: 'São Paulo',
    preco_referencia: 150,
    contato: 'contato@consultoria.com',
    tags: ['consultoria', 'cardapio'],
    status: 'ativo',
    criado_em: new Date().toISOString(),
    anunciante: {
      id: '1',
      nome: 'João Silva',
      handle: 'joao.chef',
      plano: 'Pro'
    }
  }
];

const mockReceitas = [
  {
    id: '1',
    autor_id: '1',
    nome: 'Risoto de Cogumelos',
    categoria: 'Italiana',
    porcoes: 4,
    ingredientes: ['Arroz arbóreo 300g', 'Cogumelos variados 400g', 'Caldo de legumes 1L'],
    preparo: 'Refogue os cogumelos, adicione o arroz...',
    custo_por_porcao: 12.50,
    foto: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
    tags: ['risoto', 'cogumelos', 'italiana'],
    criado_em: new Date().toISOString(),
    autor: {
      id: '1',
      nome: 'João Silva',
      handle: 'joao.chef'
    }
  }
];

export default function ExplorarPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('tendencias');
  const [posts, setPosts] = useState<Post[]>([]);
  const [pessoas, setPessoas] = useState<Usuario[]>(mockSugestoesPessoas);
  const [servicos, setServicos] = useState<Servico[]>(mockServicos);
  const [receitas, setReceitas] = useState<ReceitaShare[]>(mockReceitas);

  useEffect(() => {
    // TODO: Carregar dados do Supabase baseado na aba ativa
    loadDataForTab(activeTab);
  }, [activeTab]);

  const loadDataForTab = (tab: string) => {
    // Mock loading - será substituído por chamadas reais
    console.log('Loading data for tab:', tab);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/comunidade/busca?q=${encodeURIComponent(searchQuery)}`);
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
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Explorar
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Descubra conteúdo e conexões
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar posts, pessoas, receitas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filtros
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="tendencias">Tendências</TabsTrigger>
            <TabsTrigger value="para-voce">Para Você</TabsTrigger>
            <TabsTrigger value="hashtags">Hashtags</TabsTrigger>
            <TabsTrigger value="pessoas">Pessoas</TabsTrigger>
            <TabsTrigger value="conteudo">Conteúdo</TabsTrigger>
          </TabsList>

          <TabsContent value="tendencias" className="space-y-6">
            {/* Hashtags em Alta */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Hashtags em Alta
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockTrendingHashtags.map((trend) => (
                    <div
                      key={trend.hashtag}
                      className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                      onClick={() => router.push(`/comunidade/feed?hashtag=${trend.hashtag}`)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold">#{trend.hashtag}</span>
                        <Badge variant={trend.trend === 'up' ? 'default' : 'secondary'}>
                          {trend.count}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {trend.trend === 'up' ? '🔥 Crescendo' : trend.trend === 'down' ? '📉 Diminuindo' : '➡️ Estável'}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Posts em Alta */}
            <Card>
              <CardHeader>
                <CardTitle>Posts em Destaque</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* TODO: Renderizar posts em destaque */}
                  <p className="text-gray-500 text-center py-8">Carregando posts em destaque...</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="para-voce" className="space-y-6">
            {/* Recomendações Personalizadas */}
            <Card>
              <CardHeader>
                <CardTitle>Conteúdo Recomendado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* TODO: Algoritmo de recomendação */}
                  <p className="text-gray-500 text-center py-8">Carregando recomendações...</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hashtags" className="space-y-6">
            {/* Todas as Hashtags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="w-5 h-5" />
                  Todas as Hashtags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {mockTrendingHashtags.concat([
                    { hashtag: 'Restaurante', count: 320, trend: 'stable' },
                    { hashtag: 'Chef', count: 280, trend: 'up' },
                    { hashtag: 'Gastronomia', count: 245, trend: 'up' }
                  ]).map((hashtag) => (
                    <Link
                      key={hashtag.hashtag}
                      href={`/comunidade/feed?hashtag=${hashtag.hashtag}`}
                      className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center"
                    >
                      <div className="font-semibold">#{hashtag.hashtag}</div>
                      <div className="text-sm text-gray-500">{hashtag.count} posts</div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pessoas" className="space-y-6">
            {/* Sugestões de Pessoas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Pessoas para Seguir
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pessoas.map((pessoa) => (
                    <div key={pessoa.id} className="flex items-start gap-3 p-4 border rounded-lg">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={pessoa.foto} />
                        <AvatarFallback>{pessoa.nome.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Link
                          href={`/u/@${pessoa.handle}`}
                          className="font-semibold hover:underline"
                        >
                          {pessoa.nome}
                        </Link>
                        <p className="text-sm text-gray-500">@{pessoa.handle}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {pessoa.segmento} • {pessoa.seguidores_count} seguidores
                        </p>
                        <p className="text-sm mt-2">{pessoa.bio}</p>
                        <Button size="sm" variant="outline" className="mt-2">
                          Seguir
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="conteudo" className="space-y-6">
            <Tabs value="servicos" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="servicos">Serviços</TabsTrigger>
                <TabsTrigger value="receitas">Receitas</TabsTrigger>
              </TabsList>

              <TabsContent value="servicos" className="space-y-4">
                {servicos.map((servico) => (
                  <Card key={servico.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={servico.fotos[0]}
                          alt={servico.titulo}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{servico.titulo}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                por {servico.anunciante?.nome} • {servico.cidade}
                              </p>
                            </div>
                            {servico.preco_referencia && (
                              <Badge>R$ {servico.preco_referencia}</Badge>
                            )}
                          </div>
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
                ))}
              </TabsContent>

              <TabsContent value="receitas" className="space-y-4">
                {receitas.map((receita) => (
                  <Card key={receita.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={receita.foto}
                          alt={receita.nome}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{receita.nome}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                por {receita.autor?.nome} • {receita.porcoes} porções
                              </p>
                            </div>
                            {receita.custo_por_porcao && (
                              <Badge>R$ {receita.custo_por_porcao}/porção</Badge>
                            )}
                          </div>
                          <p className="text-sm mt-2">{receita.categoria}</p>
                          <div className="flex gap-2 mt-2">
                            {receita.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <Button size="sm" className="mt-2" variant="outline">
                            <ChefHat className="w-4 h-4 mr-2" />
                            Ver Receita
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}