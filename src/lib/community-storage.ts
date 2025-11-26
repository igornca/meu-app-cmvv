// Storage para dados de Comunidade + Marketplace + Educação + Anúncios
import { 
  Usuario, 
  Post, 
  Grupo, 
  ProdutoMarket, 
  Curso, 
  Anuncio,
  Pedido,
  Matricula,
  RankingEficiencia,
  NotificacaoComunidade,
  Denuncia
} from './types-community';

// ============= USUÁRIOS =============
export function getUsuarioAtual(): Usuario | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem('usuario_atual');
  return data ? JSON.parse(data) : null;
}

export function setUsuarioAtual(usuario: Usuario): void {
  localStorage.setItem('usuario_atual', JSON.stringify(usuario));
}

// ============= POSTS =============
export function getPosts(): Post[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('community_posts');
  return data ? JSON.parse(data) : [];
}

export function savePosts(posts: Post[]): void {
  localStorage.setItem('community_posts', JSON.stringify(posts));
}

export function addPost(post: Post): void {
  const posts = getPosts();
  posts.unshift(post);
  savePosts(posts);
}

// ============= GRUPOS =============
export function getGrupos(): Grupo[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('community_grupos');
  return data ? JSON.parse(data) : [];
}

export function saveGrupos(grupos: Grupo[]): void {
  localStorage.setItem('community_grupos', JSON.stringify(grupos));
}

// ============= MARKETPLACE =============
export function getProdutosMarket(): ProdutoMarket[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('marketplace_produtos');
  return data ? JSON.parse(data) : [];
}

export function saveProdutosMarket(produtos: ProdutoMarket[]): void {
  localStorage.setItem('marketplace_produtos', JSON.stringify(produtos));
}

export function getPedidos(): Pedido[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('marketplace_pedidos');
  return data ? JSON.parse(data) : [];
}

export function savePedidos(pedidos: Pedido[]): void {
  localStorage.setItem('marketplace_pedidos', JSON.stringify(pedidos));
}

// ============= EDUCAÇÃO =============
export function getCursos(): Curso[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('educacao_cursos');
  return data ? JSON.parse(data) : [];
}

export function saveCursos(cursos: Curso[]): void {
  localStorage.setItem('educacao_cursos', JSON.stringify(cursos));
}

export function getMatriculas(): Matricula[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('educacao_matriculas');
  return data ? JSON.parse(data) : [];
}

export function saveMatriculas(matriculas: Matricula[]): void {
  localStorage.setItem('educacao_matriculas', JSON.stringify(matriculas));
}

// ============= ANÚNCIOS =============
export function getAnuncios(): Anuncio[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('anuncios');
  return data ? JSON.parse(data) : [];
}

export function saveAnuncios(anuncios: Anuncio[]): void {
  localStorage.setItem('anuncios', JSON.stringify(anuncios));
}

// ============= RANKING =============
export function getRankingEficiencia(): RankingEficiencia[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('ranking_eficiencia');
  return data ? JSON.parse(data) : [];
}

export function saveRankingEficiencia(ranking: RankingEficiencia[]): void {
  localStorage.setItem('ranking_eficiencia', JSON.stringify(ranking));
}

// ============= NOTIFICAÇÕES =============
export function getNotificacoesComunidade(): NotificacaoComunidade[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('notificacoes_comunidade');
  return data ? JSON.parse(data) : [];
}

export function saveNotificacoesComunidade(notificacoes: NotificacaoComunidade[]): void {
  localStorage.setItem('notificacoes_comunidade', JSON.stringify(notificacoes));
}

// ============= DENÚNCIAS =============
export function getDenuncias(): Denuncia[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('denuncias');
  return data ? JSON.parse(data) : [];
}

export function saveDenuncias(denuncias: Denuncia[]): void {
  localStorage.setItem('denuncias', JSON.stringify(denuncias));
}

// ============= SEEDS =============
export function seedCommunityData(): void {
  // Seed usuários
  const usuarioAtual: Usuario = {
    id: 'user-1',
    nome: 'Chef Carlos Silva',
    email: 'carlos@example.com',
    papel: 'membro_premium',
    plano: 'premium_mensal',
    cidade: 'São Paulo',
    estado: 'SP',
    segmento: 'burger',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    bio: 'Chef especializado em hambúrgueres artesanais',
    verificado: true,
    badges: ['chef_top', 'top_10_cmv'],
    criadoEm: new Date()
  };
  setUsuarioAtual(usuarioAtual);

  // Seed posts
  const posts: Post[] = [
    {
      id: 'post-1',
      autorId: 'user-1',
      tipo: 'texto',
      titulo: 'Dica de CMV para hambúrgueres',
      corpo: 'Pessoal, consegui reduzir meu CMV de 38% para 31% trocando o fornecedor de pão. Alguém mais tem dicas?',
      midia: [],
      tags: ['#CMV', '#Hamburguer', '#Fornecedores'],
      visibilidade: 'publica',
      cidade: 'São Paulo',
      estado: 'SP',
      curtidas: 24,
      comentarios: 8,
      compartilhamentos: 3,
      salvos: 12,
      criadoEm: new Date(Date.now() - 2 * 60 * 60 * 1000),
      atualizadoEm: new Date()
    },
    {
      id: 'post-2',
      autorId: 'user-2',
      tipo: 'foto',
      titulo: 'Novo cardápio de drinks',
      corpo: 'Lançamos nossa nova linha de drinks autorais! CMV médio de 28% 🍹',
      midia: ['https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600'],
      tags: ['#Drinks', '#EngenhariaDeCardapio'],
      visibilidade: 'publica',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      curtidas: 45,
      comentarios: 12,
      compartilhamentos: 7,
      salvos: 23,
      criadoEm: new Date(Date.now() - 5 * 60 * 60 * 1000),
      atualizadoEm: new Date()
    }
  ];
  savePosts(posts);

  // Seed grupos
  const grupos: Grupo[] = [
    {
      id: 'grupo-1',
      nome: 'Hambúrguer Artesanal',
      descricao: 'Grupo para troca de experiências sobre hambúrgueres artesanais',
      tipo: 'publico',
      categoria: 'hamburguer',
      adminId: 'user-1',
      membros: ['user-1', 'user-2', 'user-3'],
      postFixados: [],
      criadoEm: new Date()
    },
    {
      id: 'grupo-2',
      nome: 'Gestão de Bebidas',
      descricao: 'Dicas e estratégias para gestão de bar e drinks',
      tipo: 'publico',
      categoria: 'drinks',
      adminId: 'user-2',
      membros: ['user-2', 'user-4'],
      postFixados: [],
      criadoEm: new Date()
    }
  ];
  saveGrupos(grupos);

  // Seed produtos marketplace
  const produtos: ProdutoMarket[] = [
    {
      id: 'prod-1',
      vendedorId: 'user-5',
      titulo: 'Pão Brioche Premium - Caixa com 50 unidades',
      descricao: 'Pão brioche artesanal, perfeito para hambúrgueres gourmet',
      categoria: 'insumos',
      fotos: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'],
      preco: 125.00,
      unidade: 'cx',
      estoque: 50,
      prazoEnvio: '2-3 dias úteis',
      cidade: 'São Paulo',
      estado: 'SP',
      segmentos: ['burger', 'cafe'],
      premiumBoost: true,
      avaliacaoMedia: 4.8,
      totalAvaliacoes: 23,
      views: 340,
      cliques: 45,
      criadoEm: new Date()
    }
  ];
  saveProdutosMarket(produtos);

  // Seed cursos
  const cursos: Curso[] = [
    {
      id: 'curso-1',
      titulo: 'Como Calcular CMV Corretamente',
      descricao: 'Aprenda a calcular o CMV dos seus pratos de forma profissional',
      categoria: 'Gestão Financeira',
      nivel: 'iniciante',
      instrutorId: 'user-6',
      capa: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600',
      duracao: 120,
      aulas: [],
      premium: false,
      avaliacaoMedia: 4.9,
      totalAlunos: 234,
      criadoEm: new Date()
    },
    {
      id: 'curso-2',
      titulo: 'Engenharia de Cardápio Avançada',
      descricao: 'Técnicas avançadas para otimizar seu cardápio e aumentar lucros',
      categoria: 'Engenharia de Cardápio',
      nivel: 'avancado',
      instrutorId: 'user-6',
      capa: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
      duracao: 180,
      aulas: [],
      premium: true,
      preco: 197.00,
      avaliacaoMedia: 5.0,
      totalAlunos: 89,
      criadoEm: new Date()
    }
  ];
  saveCursos(cursos);

  console.log('✅ Dados de comunidade seedados com sucesso!');
}
