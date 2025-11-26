"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp, Search, HelpCircle, ArrowLeft, Calculator, TrendingUp, DollarSign, Package, FileText, Settings } from 'lucide-react';
import Link from 'next/link';

interface FAQ {
  id: string;
  categoria: string;
  pergunta: string;
  resposta: string;
  tags: string[];
}

const faqs: FAQ[] = [
  {
    id: '1',
    categoria: 'CMV Básico',
    pergunta: 'O que é CMV?',
    resposta: 'CMV significa Custo de Mercadoria Vendida. É o valor total gasto para produzir um prato ou produto, incluindo todos os ingredientes utilizados. O CMV é essencial para calcular o preço de venda correto e garantir a lucratividade do seu negócio.',
    tags: ['cmv', 'básico', 'conceito'],
  },
  {
    id: '2',
    categoria: 'CMV Básico',
    pergunta: 'Como calcular o CMV de um prato?',
    resposta: 'Para calcular o CMV: 1) Liste todos os ingredientes da receita, 2) Calcule o custo unitário de cada ingrediente (preço de compra ÷ quantidade comprada), 3) Multiplique o custo unitário pela quantidade usada na receita, 4) Some todos os custos dos ingredientes. O resultado é o CMV total da receita. Divida pelo rendimento para obter o CMV por porção.',
    tags: ['cálculo', 'receita', 'passo a passo'],
  },
  {
    id: '3',
    categoria: 'Precificação',
    pergunta: 'Qual margem de lucro devo usar?',
    resposta: 'A margem de lucro ideal varia por tipo de estabelecimento: Restaurantes fast-food: 30-40%, Restaurantes casuais: 40-50%, Restaurantes fine dining: 50-70%. O importante é que o CMV não ultrapasse 35% do preço de venda. Use a fórmula: Preço de Venda = CMV ÷ (1 - % margem desejada).',
    tags: ['margem', 'lucro', 'preço'],
  },
  {
    id: '4',
    categoria: 'Precificação',
    pergunta: 'Por que o CMV não deve passar de 35%?',
    resposta: 'Quando o CMV ultrapassa 35% do preço de venda, sobra pouco para cobrir outros custos operacionais (aluguel, funcionários, energia, etc.) e ainda gerar lucro. Um CMV acima de 35% pode comprometer a saúde financeira do negócio. O ideal é manter entre 25-35%.',
    tags: ['cmv', 'percentual', 'limite'],
  },
  {
    id: '5',
    categoria: 'Ingredientes',
    pergunta: 'Como cadastrar ingredientes corretamente?',
    resposta: 'Ao cadastrar ingredientes: 1) Use o nome completo e específico, 2) Escolha a unidade de medida correta (kg, g, L, ml, unidade), 3) Informe o preço total de compra, 4) Informe a quantidade total comprada, 5) Adicione o fornecedor para facilitar o controle. O sistema calculará automaticamente o custo unitário.',
    tags: ['ingredientes', 'cadastro', 'tutorial'],
  },
  {
    id: '6',
    categoria: 'Ingredientes',
    pergunta: 'Como acompanhar variações de preço?',
    resposta: 'O sistema mantém um histórico automático de preços. Sempre que você atualizar o preço de um ingrediente, o valor anterior é salvo no histórico. Você pode visualizar o gráfico de variação, filtrar por período e adicionar anotações explicando as mudanças (ex: "alta do dólar", "mudança de fornecedor").',
    tags: ['preços', 'histórico', 'variação'],
  },
  {
    id: '7',
    categoria: 'Receitas',
    pergunta: 'Como criar uma receita?',
    resposta: 'Para criar uma receita: 1) Clique em "Nova Receita", 2) Preencha nome e categoria, 3) Informe o rendimento (quantas porções a receita produz), 4) Adicione os ingredientes um por um com suas quantidades, 5) Acompanhe a pré-visualização do CMV em tempo real, 6) Salve a receita. O sistema calculará automaticamente o CMV total e por porção.',
    tags: ['receita', 'cadastro', 'passo a passo'],
  },
  {
    id: '8',
    categoria: 'Receitas',
    pergunta: 'O que é o rendimento de uma receita?',
    resposta: 'Rendimento é o número de porções que a receita produz. Por exemplo, se uma receita de lasanha rende 8 porções, o CMV total será dividido por 8 para calcular o custo de cada porção. É importante ser preciso no rendimento para ter um CMV correto por porção.',
    tags: ['rendimento', 'porção', 'receita'],
  },
  {
    id: '9',
    categoria: 'Custos Fixos',
    pergunta: 'O que são custos fixos?',
    resposta: 'Custos fixos são despesas operacionais que não variam com a quantidade produzida: aluguel, energia, gás, água, salários, etc. Você pode cadastrá-los como mensais, diários ou por prato. O sistema incluirá esses custos no cálculo do CMV para uma precificação mais precisa.',
    tags: ['custos fixos', 'operacional', 'despesas'],
  },
  {
    id: '10',
    categoria: 'Custos Fixos',
    pergunta: 'Como adicionar custos fixos ao CMV?',
    resposta: 'Vá em "Custos Fixos" e cadastre suas despesas operacionais. Escolha o tipo: Mensal (ex: aluguel), Diário (ex: energia), ou Por Prato (ex: embalagem). O sistema distribuirá automaticamente esses custos no cálculo do CMV de cada receita, dando uma visão mais realista do custo total.',
    tags: ['custos fixos', 'cadastro', 'cmv'],
  },
  {
    id: '11',
    categoria: 'Relatórios',
    pergunta: 'Como usar os filtros nos relatórios?',
    resposta: 'Os relatórios possuem filtros avançados: Categoria (filtre por tipo de prato), Fornecedor (veja custos por fornecedor), Data (analise períodos específicos). Combine os filtros para análises detalhadas. Use "Limpar Filtros" para voltar à visualização completa.',
    tags: ['relatórios', 'filtros', 'análise'],
  },
  {
    id: '12',
    categoria: 'Relatórios',
    pergunta: 'Como exportar relatórios?',
    resposta: 'Você pode exportar relatórios em 3 formatos: PDF (para impressão e apresentações), Excel (para análises avançadas), CSV (para importar em outros sistemas). Clique no botão do formato desejado e o arquivo será baixado automaticamente.',
    tags: ['exportar', 'pdf', 'excel', 'csv'],
  },
  {
    id: '13',
    categoria: 'Configurações',
    pergunta: 'Como ativar o modo escuro?',
    resposta: 'Vá em Configurações e ative a opção "Modo Escuro". O tema será aplicado imediatamente em todo o aplicativo. Suas preferências são salvas automaticamente e mantidas entre sessões.',
    tags: ['modo escuro', 'tema', 'configurações'],
  },
  {
    id: '14',
    categoria: 'Configurações',
    pergunta: 'Como definir margens de lucro padrão?',
    resposta: 'Em Configurações, você pode definir 3 margens de lucro padrão que serão usadas em todos os cálculos. Por exemplo: 30%, 40% e 50%. Essas margens aparecerão automaticamente nos detalhes de cada receita, mas você pode ajustá-las individualmente quando necessário.',
    tags: ['margens', 'padrão', 'configurações'],
  },
  {
    id: '15',
    categoria: 'Dicas',
    pergunta: 'Como reduzir o CMV dos meus pratos?',
    resposta: 'Estratégias para reduzir CMV: 1) Negocie melhores preços com fornecedores, 2) Compre em maior quantidade (atacado), 3) Substitua ingredientes caros por similares mais baratos, 4) Reduza desperdício com controle de estoque, 5) Revise receitas para otimizar quantidades, 6) Compare preços entre fornecedores.',
    tags: ['dicas', 'redução', 'otimização'],
  },
  {
    id: '16',
    categoria: 'Dicas',
    pergunta: 'Com que frequência devo atualizar preços?',
    resposta: 'Recomendamos atualizar preços: Semanalmente para ingredientes perecíveis (frutas, verduras, carnes), Mensalmente para ingredientes não-perecíveis, Sempre que houver mudança significativa de preço (>10%). Manter preços atualizados garante cálculos precisos e evita prejuízos.',
    tags: ['preços', 'atualização', 'frequência'],
  },
  {
    id: '17',
    categoria: 'Problemas Comuns',
    pergunta: 'Meu CMV está muito alto, o que fazer?',
    resposta: 'Se o CMV está acima de 35%: 1) Revise os preços dos ingredientes (podem estar desatualizados), 2) Verifique se as quantidades na receita estão corretas, 3) Considere substituir ingredientes muito caros, 4) Renegocie com fornecedores, 5) Aumente o preço de venda ou 6) Reduza o tamanho das porções (mantendo qualidade).',
    tags: ['problema', 'cmv alto', 'solução'],
  },
  {
    id: '18',
    categoria: 'Problemas Comuns',
    pergunta: 'Como lidar com ingredientes sazonais?',
    resposta: 'Para ingredientes sazonais: 1) Cadastre o preço médio anual, 2) Crie versões diferentes da receita (verão/inverno), 3) Use o histórico de preços para prever variações, 4) Considere substituições quando o preço estiver alto, 5) Ajuste o preço de venda conforme a sazonalidade.',
    tags: ['sazonal', 'variação', 'estratégia'],
  },
];

const categorias = Array.from(new Set(faqs.map(f => f.categoria)));

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const faqsFiltrados = faqs.filter(faq => {
    const matchSearch = searchTerm === '' || 
      faq.pergunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.resposta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchCategoria = !selectedCategoria || faq.categoria === selectedCategoria;
    
    return matchSearch && matchCategoria;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoriaIcon = (categoria: string) => {
    switch (categoria) {
      case 'CMV Básico':
        return <Calculator className="w-5 h-5" />;
      case 'Precificação':
        return <DollarSign className="w-5 h-5" />;
      case 'Ingredientes':
        return <Package className="w-5 h-5" />;
      case 'Receitas':
        return <FileText className="w-5 h-5" />;
      case 'Custos Fixos':
        return <TrendingUp className="w-5 h-5" />;
      case 'Relatórios':
        return <FileText className="w-5 h-5" />;
      case 'Configurações':
        return <Settings className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4 text-white hover:text-blue-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <HelpCircle className="w-12 h-12 text-blue-400" />
              <h1 className="text-4xl font-bold text-white">
                Perguntas Frequentes
              </h1>
            </div>
            <p className="text-xl text-blue-200">
              Encontre respostas para as dúvidas mais comuns sobre o sistema de CMV
            </p>
          </div>
        </div>

        {/* Busca */}
        <Card className="mb-6 shadow-2xl">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Buscar por pergunta, resposta ou palavra-chave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 text-lg h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filtro por Categoria */}
        <Card className="mb-6 shadow-2xl">
          <CardHeader>
            <CardTitle>Filtrar por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategoria === null ? "default" : "outline"}
                onClick={() => setSelectedCategoria(null)}
                className="gap-2"
              >
                Todas
              </Button>
              {categorias.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategoria === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategoria(cat)}
                  className="gap-2"
                >
                  {getCategoriaIcon(cat)}
                  {cat}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lista de FAQs */}
        <div className="space-y-4">
          {faqsFiltrados.length === 0 ? (
            <Card className="shadow-2xl">
              <CardContent className="py-12 text-center">
                <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-xl text-muted-foreground">
                  Nenhuma pergunta encontrada
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Tente buscar com outras palavras-chave
                </p>
              </CardContent>
            </Card>
          ) : (
            faqsFiltrados.map((faq) => (
              <Card
                key={faq.id}
                className="shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => toggleExpand(faq.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoriaIcon(faq.categoria)}
                        <Badge variant="secondary">{faq.categoria}</Badge>
                      </div>
                      <CardTitle className="text-xl">{faq.pergunta}</CardTitle>
                    </div>
                    <Button variant="ghost" size="sm">
                      {expandedId === faq.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                {expandedId === faq.id && (
                  <CardContent>
                    <div className="pt-4 border-t">
                      <p className="text-base leading-relaxed text-muted-foreground mb-4">
                        {faq.resposta}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {faq.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))
          )}
        </div>

        {/* Footer de Ajuda */}
        <Card className="mt-8 shadow-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
          <CardHeader>
            <CardTitle className="text-2xl">Ainda tem dúvidas?</CardTitle>
            <CardDescription className="text-blue-100">
              Estamos aqui para ajudar você a aproveitar ao máximo o sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Se você não encontrou a resposta que procurava, explore o sistema e experimente as funcionalidades. 
              A melhor forma de aprender é praticando!
            </p>
            <Link href="/">
              <Button variant="secondary" size="lg" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Voltar ao Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
