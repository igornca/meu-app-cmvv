// Storage Mock para Plataforma - Comunidade + Marketplace + Educação + Anúncios
import {
  Usuario,
  Post,
  Grupo,
  ProdutoMarket,
  Curso,
  Trilha,
  Anuncio,
  Notificacao,
  RankingEficiencia,
  Pedido,
  Matricula,
  BeneficioPremium,
} from './platform-types';

// ============= STORAGE KEYS =============
const STORAGE_KEYS = {
  USUARIOS: 'platform_usuarios',
  POSTS: 'platform_posts',
  GRUPOS: 'platform_grupos',
  PRODUTOS: 'platform_produtos',
  CURSOS: 'platform_cursos',
  TRILHAS: 'platform_trilhas',
  ANUNCIOS: 'platform_anuncios',
  NOTIFICACOES: 'platform_notificacoes',
  RANKING: 'platform_ranking',
  PEDIDOS: 'platform_pedidos',
  MATRICULAS: 'platform_matriculas',
  BENEFICIOS: 'platform_beneficios',
};

// ============= HELPERS =============
function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
}

function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ============= USUÁRIOS =============
export function getUsuarios(): Usuario[] {
  return getFromStorage(STORAGE_KEYS.USUARIOS, []);
}

export function getUsuarioAtual(): Usuario {
  const usuarios = getUsuarios();
  // Retorna primeiro usuário ou cria um padrão
  if (usuarios.length > 0) return usuarios[0];
  
  const usuarioPadrao: Usuario = {
    id: '1',
    nome: 'Chef Demo',
    email: 'chef@demo.com',
    papel: 'lojista_dono',
    plano: 'free',
    cidade: 'São Paulo',
    estado: 'SP',
    segmento: 'burger',
    verificado: false,
    badges: [],
    criadoEm: new Date(),
    compartilharCMV: false,
  };
  
  saveToStorage(STORAGE_KEYS.USUARIOS, [usuarioPadrao]);
  return usuarioPadrao;
}

export function salvarUsuario(usuario: Usuario): void {
  const usuarios = getUsuarios();
  const index = usuarios.findIndex(u => u.id === usuario.id);
  if (index >= 0) {
    usuarios[index] = usuario;
  } else {
    usuarios.push(usuario);
  }
  saveToStorage(STORAGE_KEYS.USUARIOS, usuarios);
}

// ============= POSTS =============
export function getPosts(): Post[] {
  return getFromStorage(STORAGE_KEYS.POSTS, []);
}

export function salvarPost(post: Post): void {
  const posts = getPosts();
  const index = posts.findIndex(p => p.id === post.id);
  if (index >= 0) {
    posts[index] = post;
  } else {
    posts.push(post);
  }
  saveToStorage(STORAGE_KEYS.POSTS, posts);
}

export function deletarPost(postId: string): void {
  const posts = getPosts().filter(p => p.id !== postId);
  saveToStorage(STORAGE_KEYS.POSTS, posts);
}

// ============= GRUPOS =============
export function getGrupos(): Grupo[] {
  return getFromStorage(STORAGE_KEYS.GRUPOS, []);
}

export function salvarGrupo(grupo: Grupo): void {
  const grupos = getGrupos();
  const index = grupos.findIndex(g => g.id === grupo.id);
  if (index >= 0) {
    grupos[index] = grupo;
  } else {
    grupos.push(grupo);
  }
  saveToStorage(STORAGE_KEYS.GRUPOS, grupos);
}

// ============= PRODUTOS MARKETPLACE =============
export function getProdutos(): ProdutoMarket[] {
  return getFromStorage(STORAGE_KEYS.PRODUTOS, []);
}

export function salvarProduto(produto: ProdutoMarket): void {
  const produtos = getProdutos();
  const index = produtos.findIndex(p => p.id === produto.id);
  if (index >= 0) {
    produtos[index] = produto;
  } else {
    produtos.push(produto);
  }
  saveToStorage(STORAGE_KEYS.PRODUTOS, produtos);
}

export function deletarProduto(produtoId: string): void {
  const produtos = getProdutos().filter(p => p.id !== produtoId);
  saveToStorage(STORAGE_KEYS.PRODUTOS, produtos);
}

// ============= CURSOS =============
export function getCursos(): Curso[] {
  return getFromStorage(STORAGE_KEYS.CURSOS, []);
}

export function salvarCurso(curso: Curso): void {
  const cursos = getCursos();
  const index = cursos.findIndex(c => c.id === curso.id);
  if (index >= 0) {
    cursos[index] = curso;
  } else {
    cursos.push(curso);
  }
  saveToStorage(STORAGE_KEYS.CURSOS, cursos);
}

// ============= TRILHAS =============
export function getTrilhas(): Trilha[] {
  return getFromStorage(STORAGE_KEYS.TRILHAS, []);
}

export function salvarTrilha(trilha: Trilha): void {
  const trilhas = getTrilhas();
  const index = trilhas.findIndex(t => t.id === trilha.id);
  if (index >= 0) {
    trilhas[index] = trilha;
  } else {
    trilhas.push(trilha);
  }
  saveToStorage(STORAGE_KEYS.TRILHAS, trilhas);
}

// ============= ANÚNCIOS =============
export function getAnuncios(): Anuncio[] {
  return getFromStorage(STORAGE_KEYS.ANUNCIOS, []);
}

export function salvarAnuncio(anuncio: Anuncio): void {
  const anuncios = getAnuncios();
  const index = anuncios.findIndex(a => a.id === anuncio.id);
  if (index >= 0) {
    anuncios[index] = anuncio;
  } else {
    anuncios.push(anuncio);
  }
  saveToStorage(STORAGE_KEYS.ANUNCIOS, anuncios);
}

// ============= NOTIFICAÇÕES =============
export function getNotificacoesPlatform(): Notificacao[] {
  return getFromStorage(STORAGE_KEYS.NOTIFICACOES, []);
}

export function salvarNotificacao(notificacao: Notificacao): void {
  const notificacoes = getNotificacoesPlatform();
  notificacoes.unshift(notificacao);
  saveToStorage(STORAGE_KEYS.NOTIFICACOES, notificacoes);
}

export function marcarNotificacaoLida(notificacaoId: string): void {
  const notificacoes = getNotificacoesPlatform();
  const notificacao = notificacoes.find(n => n.id === notificacaoId);
  if (notificacao) {
    notificacao.lida = true;
    saveToStorage(STORAGE_KEYS.NOTIFICACOES, notificacoes);
  }
}

// ============= RANKING =============
export function getRanking(): RankingEficiencia[] {
  return getFromStorage(STORAGE_KEYS.RANKING, []);
}

export function salvarRanking(ranking: RankingEficiencia[]): void {
  saveToStorage(STORAGE_KEYS.RANKING, ranking);
}

// ============= PEDIDOS =============
export function getPedidos(): Pedido[] {
  return getFromStorage(STORAGE_KEYS.PEDIDOS, []);
}

export function salvarPedido(pedido: Pedido): void {
  const pedidos = getPedidos();
  const index = pedidos.findIndex(p => p.id === pedido.id);
  if (index >= 0) {
    pedidos[index] = pedido;
  } else {
    pedidos.push(pedido);
  }
  saveToStorage(STORAGE_KEYS.PEDIDOS, pedidos);
}

// ============= MATRÍCULAS =============
export function getMatriculas(): Matricula[] {
  return getFromStorage(STORAGE_KEYS.MATRICULAS, []);
}

export function salvarMatricula(matricula: Matricula): void {
  const matriculas = getMatriculas();
  const index = matriculas.findIndex(m => m.id === matricula.id);
  if (index >= 0) {
    matriculas[index] = matricula;
  } else {
    matriculas.push(matricula);
  }
  saveToStorage(STORAGE_KEYS.MATRICULAS, matriculas);
}

// ============= BENEFÍCIOS PREMIUM =============
export function getBeneficios(): BeneficioPremium[] {
  const beneficios: BeneficioPremium[] = [
    {
      id: '1',
      nome: 'Plano Free',
      descricao: 'Acesso básico à plataforma',
      planoRequerido: 'free',
      limites: {
        videosMaxMes: 3,
        videosMaxTamanhoMB: 100,
        postsMaxMes: 10,
        anunciosMaxAtivos: 5,
        produtosMaxAtivos: 10,
        cursosGratisMax: 5,
      },
      taxas: {
        marketplacePercentual: 15,
        cpcDesconto: 0,
      },
      boosts: {
        visibilidadeSemanal: 0,
      },
    },
    {
      id: '2',
      nome: 'Plano Premium',
      descricao: 'Acesso completo com benefícios exclusivos',
      planoRequerido: 'premium',
      limites: {
        videosMaxMes: 999,
        videosMaxTamanhoMB: 1024,
        postsMaxMes: 999,
        anunciosMaxAtivos: 50,
        produtosMaxAtivos: 100,
        cursosGratisMax: 999,
      },
      taxas: {
        marketplacePercentual: 8,
        cpcDesconto: 20,
      },
      boosts: {
        visibilidadeSemanal: 3,
      },
    },
  ];
  
  return getFromStorage(STORAGE_KEYS.BENEFICIOS, beneficios);
}

// ============= SEEDS (DADOS DE EXEMPLO) =============
export function inicializarDadosPlataforma(): void {
  // Verificar se já foi inicializado
  if (getUsuarios().length > 0) return;

  const usuarioAtual = getUsuarioAtual();
  
  // Criar usuários de exemplo
  const usuarios: Usuario[] = [
    usuarioAtual,
    {
      id: '2',
      nome: 'Maria Silva',
      email: 'maria@exemplo.com',
      papel: 'marca_fornecedor',
      plano: 'premium',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      segmento: 'fornecedor',
      verificado: true,
      badges: ['Fornecedor Verificado'],
      criadoEm: new Date('2024-01-15'),
      compartilharCMV: false,
    },
    {
      id: '3',
      nome: 'João Santos',
      email: 'joao@exemplo.com',
      papel: 'instrutor',
      plano: 'premium',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      segmento: 'educacao',
      verificado: true,
      badges: ['Instrutor Certificado'],
      criadoEm: new Date('2024-02-01'),
      compartilharCMV: false,
    },
    {
      id: '4',
      nome: 'Ana Costa',
      email: 'ana@exemplo.com',
      papel: 'lojista_dono',
      plano: 'premium',
      cidade: 'São Paulo',
      estado: 'SP',
      segmento: 'pizza',
      verificado: true,
      badges: ['Chef Top', 'Top 10% CMV'],
      criadoEm: new Date('2024-01-20'),
      cmvMedio: 28.5,
      compartilharCMV: true,
    },
  ];
  
  saveToStorage(STORAGE_KEYS.USUARIOS, usuarios);

  // Criar posts de exemplo
  const posts: Post[] = [
    {
      id: '1',
      autorId: '4',
      autor: usuarios[3],
      tipo: 'texto',
      titulo: 'Dica: Como reduzir CMV em pizzas',
      corpo: 'Pessoal, consegui reduzir meu CMV de 35% para 28% mudando fornecedor de queijo. Alguém mais tem dicas?',
      tags: ['#CMV', '#Pizza', '#Dicas'],
      midia: [],
      visibilidade: 'publica',
      cidade: 'São Paulo',
      estado: 'SP',
      curtidas: 45,
      comentarios: 12,
      salvos: 8,
      compartilhamentos: 3,
      criadoEm: new Date('2024-03-15'),
      denuncias: 0,
      moderado: true,
    },
    {
      id: '2',
      autorId: '2',
      autor: usuarios[1],
      tipo: 'foto',
      titulo: 'Novos equipamentos disponíveis!',
      corpo: 'Confira nossa linha de fornos profissionais com 20% de desconto.',
      tags: ['#Equipamentos', '#Fornecedores'],
      midia: ['https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800'],
      visibilidade: 'publica',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      curtidas: 23,
      comentarios: 5,
      salvos: 15,
      compartilhamentos: 2,
      criadoEm: new Date('2024-03-14'),
      denuncias: 0,
      moderado: true,
    },
  ];
  
  saveToStorage(STORAGE_KEYS.POSTS, posts);

  // Criar grupos de exemplo
  const grupos: Grupo[] = [
    {
      id: '1',
      nome: 'Mestres do Hambúrguer',
      descricao: 'Grupo para donos de hamburguerias trocarem experiências',
      categoria: 'Hambúrguer',
      tipo: 'publico',
      adminId: '1',
      membros: ['1', '4'],
      postagens: [],
      criadoEm: new Date('2024-01-10'),
    },
    {
      id: '2',
      nome: 'Pizzaiolos Premium',
      descricao: 'Grupo exclusivo para membros premium',
      categoria: 'Pizza',
      tipo: 'premium',
      adminId: '4',
      membros: ['4'],
      postagens: [],
      criadoEm: new Date('2024-02-05'),
    },
  ];
  
  saveToStorage(STORAGE_KEYS.GRUPOS, grupos);

  // Criar produtos marketplace
  const produtos: ProdutoMarket[] = [
    {
      id: '1',
      vendedorId: '2',
      vendedor: usuarios[1],
      titulo: 'Forno Industrial 6 Pizzas',
      descricao: 'Forno profissional a gás, capacidade 6 pizzas, temperatura até 400°C',
      categoria: 'equipamentos',
      segmentoTag: ['pizza', 'padaria'],
      fotos: ['https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800'],
      preco: 8500,
      unidade: 'un',
      estoque: 5,
      prazoEnvio: '7-10 dias úteis',
      localizacao: 'Rio de Janeiro, RJ',
      politicas: 'Garantia de 1 ano. Instalação inclusa.',
      premiumBoost: true,
      verificado: true,
      avaliacaoMedia: 4.8,
      totalAvaliacoes: 12,
      views: 245,
      cliques: 45,
      vendas: 3,
      criadoEm: new Date('2024-02-01'),
      atualizadoEm: new Date('2024-03-10'),
      ativo: true,
    },
    {
      id: '2',
      vendedorId: '2',
      vendedor: usuarios[1],
      titulo: 'Queijo Mussarela Premium - Caixa 10kg',
      descricao: 'Queijo mussarela de alta qualidade para pizzas e lanches',
      categoria: 'insumos',
      segmentoTag: ['pizza', 'burger'],
      fotos: ['https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800'],
      preco: 185,
      unidade: 'cx',
      estoque: 50,
      prazoEnvio: '2-3 dias úteis',
      localizacao: 'São Paulo, SP',
      politicas: 'Produto refrigerado. Validade mínima de 30 dias.',
      premiumBoost: false,
      verificado: true,
      avaliacaoMedia: 4.9,
      totalAvaliacoes: 28,
      views: 512,
      cliques: 89,
      vendas: 15,
      criadoEm: new Date('2024-01-15'),
      atualizadoEm: new Date('2024-03-12'),
      ativo: true,
    },
  ];
  
  saveToStorage(STORAGE_KEYS.PRODUTOS, produtos);

  // Criar cursos
  const cursos: Curso[] = [
    {
      id: '1',
      titulo: 'Como Calcular CMV Corretamente',
      descricao: 'Aprenda a calcular o Custo de Mercadoria Vendida de forma profissional',
      instrutorId: '3',
      instrutor: usuarios[2],
      categoria: 'Gestão Financeira',
      nivel: 'iniciante',
      cargaHoraria: 4,
      thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800',
      premium: false,
      aulas: ['1', '2', '3'],
      totalAulas: 3,
      avaliacaoMedia: 4.7,
      totalAvaliacoes: 45,
      totalAlunos: 128,
      criadoEm: new Date('2024-01-10'),
      atualizadoEm: new Date('2024-03-01'),
      ativo: true,
    },
    {
      id: '2',
      titulo: 'Engenharia de Cardápio Avançada',
      descricao: 'Técnicas avançadas para otimizar seu cardápio e aumentar lucros',
      instrutorId: '3',
      instrutor: usuarios[2],
      categoria: 'Engenharia de Cardápio',
      nivel: 'avancado',
      cargaHoraria: 8,
      thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      premium: true,
      preco: 297,
      aulas: ['4', '5', '6'],
      totalAulas: 3,
      avaliacaoMedia: 4.9,
      totalAvaliacoes: 32,
      totalAlunos: 67,
      criadoEm: new Date('2024-02-01'),
      atualizadoEm: new Date('2024-03-05'),
      ativo: true,
    },
  ];
  
  saveToStorage(STORAGE_KEYS.CURSOS, cursos);

  // Criar trilhas
  const trilhas: Trilha[] = [
    {
      id: '1',
      nome: 'Gestão Financeira Completa',
      descricao: 'Domine todos os aspectos financeiros do seu restaurante',
      categoria: 'Gestão',
      cursos: ['1'],
      thumbnail: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800',
      premium: false,
      criadoEm: new Date('2024-01-15'),
    },
  ];
  
  saveToStorage(STORAGE_KEYS.TRILHAS, trilhas);

  // Criar anúncios
  const anuncios: Anuncio[] = [
    {
      id: '1',
      anuncianteId: '2',
      anunciante: usuarios[1],
      objetivo: 'visitas_produto',
      titulo: 'Equipamentos com 20% OFF',
      descricao: 'Aproveite nossa promoção de equipamentos profissionais',
      criativo: {
        tipo: 'imagem',
        url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
      },
      destino: {
        tipo: 'produto',
        id: '1',
      },
      publico: {
        segmentos: ['pizza', 'burger'],
      },
      orcamento: {
        tipo: 'diario',
        valor: 50,
        gasto: 23.5,
      },
      duracao: {
        dataInicio: new Date('2024-03-10'),
        dataFim: new Date('2024-03-24'),
      },
      limiteFrequencia: 3,
      status: 'ativo',
      metricas: {
        impressoes: 1250,
        cliques: 47,
        ctr: 3.76,
        cpc: 0.5,
        cpm: 18.8,
        conversoes: 3,
      },
      criadoEm: new Date('2024-03-09'),
      atualizadoEm: new Date('2024-03-15'),
    },
  ];
  
  saveToStorage(STORAGE_KEYS.ANUNCIOS, anuncios);

  // Criar ranking
  const ranking: RankingEficiencia[] = [
    {
      id: '1',
      usuarioId: '4',
      usuario: usuarios[3],
      cmvMedio: 28.5,
      posicao: 1,
      cidade: 'São Paulo',
      segmento: 'pizza',
      periodo: 'mensal',
      dataCalculo: new Date(),
    },
  ];
  
  saveToStorage(STORAGE_KEYS.RANKING, ranking);
}
