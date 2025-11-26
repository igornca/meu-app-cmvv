// Tipos para Sistema de Plataforma - Comunidade + Marketplace + Educação + Anúncios

// ============= PAPÉIS & PLANOS =============
export type UserRole = 
  | 'admin' 
  | 'moderador' 
  | 'instrutor' 
  | 'marca_fornecedor' 
  | 'lojista_dono' 
  | 'membro_free' 
  | 'membro_premium';

export type PlanType = 'free' | 'premium';
export type PlanPeriod = 'mensal' | 'anual';
export type SubscriptionStatus = 'ativa' | 'cancelada' | 'expirada' | 'pendente';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  papel: UserRole;
  plano: PlanType;
  cidade: string;
  estado: string;
  segmento: string; // bar, burger, sushi, pizza, café, padaria, etc
  avatar?: string;
  bio?: string;
  verificado: boolean;
  badges: string[]; // 'Chef Top', 'Top 10% CMV', etc
  criadoEm: Date;
  cmvMedio?: number; // opt-in para ranking
  compartilharCMV: boolean;
}

export interface Assinatura {
  id: string;
  usuarioId: string;
  plano: PlanType;
  periodicidade: PlanPeriod;
  status: SubscriptionStatus;
  dataInicio: Date;
  dataFim: Date;
  valorMensal: number;
  faturas: Fatura[];
}

export interface Fatura {
  id: string;
  assinaturaId: string;
  valor: number;
  status: 'paga' | 'pendente' | 'cancelada';
  dataPagamento?: Date;
  dataVencimento: Date;
}

export interface BeneficioPremium {
  id: string;
  nome: string;
  descricao: string;
  planoRequerido: PlanType;
  limites: {
    videosMaxMes?: number;
    videosMaxTamanhoMB?: number;
    postsMaxMes?: number;
    anunciosMaxAtivos?: number;
    produtosMaxAtivos?: number;
    cursosGratisMax?: number;
  };
  taxas: {
    marketplacePercentual?: number;
    cpcDesconto?: number;
  };
  boosts: {
    visibilidadeSemanal?: number;
  };
}

// ============= COMUNIDADE =============
export type PostType = 'texto' | 'foto' | 'video' | 'enquete' | 'anexo';
export type PostVisibility = 'publica' | 'premium';

export interface Post {
  id: string;
  autorId: string;
  autor: Usuario;
  tipo: PostType;
  titulo?: string;
  corpo: string;
  tags: string[]; // #CMV, #EngenhariaDeCardapio, etc
  midia: string[]; // URLs de fotos/vídeos
  duracao?: number; // para vídeos, em segundos
  visibilidade: PostVisibility;
  cidade?: string;
  estado?: string;
  curtidas: number;
  comentarios: number;
  salvos: number;
  compartilhamentos: number;
  criadoEm: Date;
  editadoEm?: Date;
  fixado?: boolean;
  denuncias: number;
  moderado: boolean;
}

export interface Comentario {
  id: string;
  postId: string;
  autorId: string;
  autor: Usuario;
  corpo: string;
  curtidas: number;
  criadoEm: Date;
  editadoEm?: Date;
}

export interface Reacao {
  id: string;
  postId?: string;
  comentarioId?: string;
  usuarioId: string;
  tipo: 'curtir' | 'salvar';
  criadoEm: Date;
}

export interface Grupo {
  id: string;
  nome: string;
  descricao: string;
  categoria: string; // Churrasco, Poke, Drinks, Padaria, etc
  tipo: 'publico' | 'privado' | 'premium';
  adminId: string;
  membros: string[]; // IDs de usuários
  postagens: string[]; // IDs de posts
  criadoEm: Date;
  avatar?: string;
  regras?: string;
}

export interface MensagemDireta {
  id: string;
  remetenteId: string;
  destinatarioId: string;
  corpo: string;
  anexos?: string[]; // URLs de arquivos
  lida: boolean;
  criadoEm: Date;
}

export interface RankingEficiencia {
  id: string;
  usuarioId: string;
  usuario: Usuario;
  cmvMedio: number;
  posicao: number;
  cidade: string;
  segmento: string;
  periodo: 'semanal' | 'mensal';
  dataCalculo: Date;
}

export interface Denuncia {
  id: string;
  denuncianteId: string;
  tipo: 'post' | 'comentario' | 'usuario';
  alvoId: string;
  motivo: string;
  descricao?: string;
  status: 'pendente' | 'analisada' | 'resolvida' | 'rejeitada';
  criadoEm: Date;
  resolvidoEm?: Date;
  moderadorId?: string;
  acao?: 'ocultar' | 'advertir' | 'banir';
}

// ============= MARKETPLACE =============
export interface ProdutoMarket {
  id: string;
  vendedorId: string;
  vendedor: Usuario;
  titulo: string;
  descricao: string;
  categoria: string; // equipamentos, insumos, cursos, consultorias
  segmentoTag: string[]; // bar, burger, sushi, pizza, café
  fotos: string[];
  videoUrl?: string;
  preco: number;
  unidade: 'cx' | 'kg' | 'un' | 'lt' | 'pacote';
  estoque: number;
  prazoEnvio: string; // "2-3 dias úteis"
  localizacao: string;
  politicas: string;
  premiumBoost: boolean;
  verificado: boolean;
  avaliacaoMedia: number;
  totalAvaliacoes: number;
  views: number;
  cliques: number;
  vendas: number;
  criadoEm: Date;
  atualizadoEm: Date;
  ativo: boolean;
}

export interface LojaMarket {
  id: string;
  usuarioId: string;
  nome: string;
  descricao: string;
  logo?: string;
  banner?: string;
  cidade: string;
  estado: string;
  telefone?: string;
  email?: string;
  site?: string;
  verificada: boolean;
  avaliacaoMedia: number;
  totalAvaliacoes: number;
  produtos: string[]; // IDs de produtos
  criadoEm: Date;
}

export interface AvaliacaoMarket {
  id: string;
  produtoId?: string;
  lojaId?: string;
  autorId: string;
  autor: Usuario;
  nota: number; // 1-5
  comentario: string;
  fotos?: string[];
  criadoEm: Date;
}

export interface Carrinho {
  id: string;
  usuarioId: string;
  itens: ItemCarrinho[];
  subtotal: number;
  taxaMarketplace: number;
  total: number;
  atualizadoEm: Date;
}

export interface ItemCarrinho {
  produtoId: string;
  produto: ProdutoMarket;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface Pedido {
  id: string;
  compradorId: string;
  comprador: Usuario;
  vendedorId: string;
  vendedor: Usuario;
  itens: ItemCarrinho[];
  subtotal: number;
  taxaMarketplace: number;
  taxaEntrega: number;
  total: number;
  status: 'pendente' | 'confirmado' | 'em_preparo' | 'enviado' | 'entregue' | 'cancelado';
  pagamento: {
    metodo: string;
    status: 'pendente' | 'aprovado' | 'recusado';
    transacaoId?: string;
  };
  entrega: {
    endereco: string;
    cidade: string;
    estado: string;
    cep: string;
    prazo: string;
    rastreio?: string;
  };
  mensagens: MensagemPedido[];
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface MensagemPedido {
  id: string;
  pedidoId: string;
  remetenteId: string;
  corpo: string;
  criadoEm: Date;
}

// ============= EDUCAÇÃO =============
export type NivelCurso = 'iniciante' | 'intermediario' | 'avancado';
export type StatusMatricula = 'ativa' | 'concluida' | 'cancelada';

export interface Curso {
  id: string;
  titulo: string;
  descricao: string;
  instrutorId: string;
  instrutor: Usuario;
  categoria: string;
  nivel: NivelCurso;
  cargaHoraria: number; // em horas
  thumbnail: string;
  videoIntro?: string;
  premium: boolean;
  preco?: number;
  aulas: string[]; // IDs de aulas
  totalAulas: number;
  avaliacaoMedia: number;
  totalAvaliacoes: number;
  totalAlunos: number;
  criadoEm: Date;
  atualizadoEm: Date;
  ativo: boolean;
}

export interface Aula {
  id: string;
  cursoId: string;
  ordem: number;
  titulo: string;
  descricao: string;
  videoUrl: string;
  duracao: number; // em minutos
  materiaisAnexos: MaterialAnexo[];
  transcricao?: string;
  quizId?: string;
  criadoEm: Date;
}

export interface MaterialAnexo {
  id: string;
  nome: string;
  tipo: 'pdf' | 'doc' | 'xls' | 'zip' | 'outro';
  url: string;
  tamanho: number; // em bytes
}

export interface Trilha {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  cursos: string[]; // IDs de cursos em ordem
  thumbnail: string;
  premium: boolean;
  criadoEm: Date;
}

export interface Matricula {
  id: string;
  usuarioId: string;
  cursoId: string;
  status: StatusMatricula;
  progresso: number; // 0-100
  dataInicio: Date;
  dataConclusao?: Date;
  certificadoId?: string;
}

export interface ProgressoAula {
  id: string;
  matriculaId: string;
  aulaId: string;
  concluida: boolean;
  tempoAssistido: number; // em segundos
  ultimaVisualizacao: Date;
}

export interface Quiz {
  id: string;
  aulaId: string;
  titulo: string;
  perguntas: Pergunta[];
  notaMinima: number; // 0-100
}

export interface Pergunta {
  id: string;
  texto: string;
  opcoes: string[];
  respostaCorreta: number; // índice da opção correta
  explicacao?: string;
}

export interface RespostaQuiz {
  id: string;
  quizId: string;
  usuarioId: string;
  respostas: number[]; // índices das respostas escolhidas
  nota: number;
  aprovado: boolean;
  dataResposta: Date;
}

export interface Certificado {
  id: string;
  usuarioId: string;
  usuario: Usuario;
  cursoId: string;
  curso: Curso;
  codigo: string; // código único de verificação
  dataEmissao: Date;
  urlPDF: string;
}

// ============= ANÚNCIOS =============
export type ObjetivoAnuncio = 'visitas_produto' | 'seguidores' | 'leads' | 'conversoes';
export type StatusAnuncio = 'rascunho' | 'em_revisao' | 'aprovado' | 'ativo' | 'pausado' | 'rejeitado' | 'concluido';

export interface Anuncio {
  id: string;
  anuncianteId: string;
  anunciante: Usuario;
  objetivo: ObjetivoAnuncio;
  titulo: string;
  descricao: string;
  criativo: {
    tipo: 'imagem' | 'video';
    url: string;
    thumbnail?: string;
  };
  destino: {
    tipo: 'post' | 'produto' | 'perfil' | 'url_externa';
    id?: string;
    url?: string;
  };
  publico: {
    cidades?: string[];
    estados?: string[];
    segmentos?: string[];
    papeis?: UserRole[];
  };
  orcamento: {
    tipo: 'diario' | 'total';
    valor: number;
    gasto: number;
  };
  duracao: {
    dataInicio: Date;
    dataFim: Date;
  };
  limiteFrequencia: number; // máximo de impressões por usuário
  status: StatusAnuncio;
  metricas: {
    impressoes: number;
    cliques: number;
    ctr: number; // Click-Through Rate
    cpc: number; // Custo Por Clique
    cpm: number; // Custo Por Mil Impressões
    conversoes: number;
  };
  moderacao?: {
    moderadorId: string;
    dataRevisao: Date;
    motivo?: string;
  };
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface BillingEvent {
  id: string;
  usuarioId: string;
  tipo: 'assinatura' | 'marketplace' | 'anuncio' | 'curso';
  descricao: string;
  valor: number;
  status: 'pendente' | 'processado' | 'cancelado';
  metadata?: Record<string, any>;
  criadoEm: Date;
}

// ============= NOTIFICAÇÕES =============
export type TipoNotificacao = 
  | 'mencao' 
  | 'resposta' 
  | 'curtida' 
  | 'seguidor' 
  | 'convite_grupo' 
  | 'pedido' 
  | 'avaliacao' 
  | 'curso' 
  | 'anuncio'
  | 'moderacao';

export interface Notificacao {
  id: string;
  usuarioId: string;
  tipo: TipoNotificacao;
  titulo: string;
  mensagem: string;
  link?: string;
  lida: boolean;
  criadoEm: Date;
  metadata?: Record<string, any>;
}

export interface PreferenciasNotificacao {
  usuarioId: string;
  email: {
    mencoes: boolean;
    respostas: boolean;
    curtidas: boolean;
    seguidores: boolean;
    pedidos: boolean;
    cursos: boolean;
  };
  push: {
    mencoes: boolean;
    respostas: boolean;
    curtidas: boolean;
    seguidores: boolean;
    pedidos: boolean;
    cursos: boolean;
  };
}

// ============= LGPD & COMPLIANCE =============
export interface ConsentimentoLGPD {
  usuarioId: string;
  termos: boolean;
  privacidade: boolean;
  marketing: boolean;
  compartilhamentoDados: boolean;
  dataConsentimento: Date;
  ipConsentimento: string;
}

export interface LogAuditoria {
  id: string;
  usuarioId?: string;
  acao: string;
  entidade: string;
  entidadeId: string;
  dadosAntigos?: Record<string, any>;
  dadosNovos?: Record<string, any>;
  ip: string;
  userAgent: string;
  criadoEm: Date;
}
