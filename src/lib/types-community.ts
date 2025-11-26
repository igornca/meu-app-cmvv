// Tipos para o sistema de Comunidade + Marketplace + Educação + Anúncios

// ============= RBAC & PLANOS =============
export type UserRole = 
  | 'admin' 
  | 'moderador' 
  | 'instrutor' 
  | 'marca_fornecedor' 
  | 'lojista_dono' 
  | 'membro_free' 
  | 'membro_premium';

export type PlanType = 'free' | 'premium_mensal' | 'premium_anual';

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
  badges: string[]; // 'chef_top', 'top_10_cmv', etc
  criadoEm: Date;
}

export interface Assinatura {
  id: string;
  usuarioId: string;
  plano: PlanType;
  status: 'ativa' | 'cancelada' | 'suspensa' | 'expirada';
  periodicidade: 'mensal' | 'anual';
  dataInicio: Date;
  dataFim: Date;
  valorMensal: number;
  faturas: Fatura[];
}

export interface Fatura {
  id: string;
  assinaturaId: string;
  valor: number;
  status: 'paga' | 'pendente' | 'vencida';
  dataEmissao: Date;
  dataVencimento: Date;
  dataPagamento?: Date;
}

export interface BeneficiosPremium {
  videosMaxMes: number;
  videosMaxSize: number; // MB
  postsMaxMes: number;
  anunciosMaxAtivos: number;
  cursosAcesso: 'limitado' | 'completo';
  taxaMarketplace: number; // percentual
  boostsSemanais: number;
  relatoriosAvancados: boolean;
  badgeVerificado: boolean;
}

// ============= COMUNIDADE =============
export type PostType = 'texto' | 'foto' | 'video' | 'enquete' | 'anexo';
export type PostVisibility = 'publica' | 'premium' | 'grupo';

export interface Post {
  id: string;
  autorId: string;
  tipo: PostType;
  titulo?: string;
  corpo: string;
  midia: string[]; // URLs
  tags: string[]; // hashtags
  visibilidade: PostVisibility;
  cidade?: string;
  estado?: string;
  grupoId?: string;
  curtidas: number;
  comentarios: number;
  compartilhamentos: number;
  salvos: number;
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface Comentario {
  id: string;
  postId: string;
  autorId: string;
  corpo: string;
  curtidas: number;
  respostas: Comentario[];
  criadoEm: Date;
}

export interface Reacao {
  id: string;
  usuarioId: string;
  postId?: string;
  comentarioId?: string;
  tipo: 'curtida' | 'salvo' | 'compartilhado';
  criadoEm: Date;
}

export interface Grupo {
  id: string;
  nome: string;
  descricao: string;
  tipo: 'publico' | 'privado' | 'premium';
  categoria: string; // churrasco, poke, drinks, padaria
  adminId: string;
  membros: string[]; // usuarioIds
  postFixados: string[]; // postIds
  avatar?: string;
  capa?: string;
  criadoEm: Date;
}

export interface MensagemDireta {
  id: string;
  remetenteId: string;
  destinatarioId: string;
  corpo: string;
  anexos: string[];
  lida: boolean;
  criadoEm: Date;
}

export interface RankingEficiencia {
  id: string;
  usuarioId: string;
  cmvMedio: number;
  posicao: number;
  cidade: string;
  segmento: string;
  periodo: 'semanal' | 'mensal';
  atualizadoEm: Date;
}

// ============= MARKETPLACE =============
export interface ProdutoMarket {
  id: string;
  vendedorId: string;
  titulo: string;
  descricao: string;
  categoria: string; // insumos, equipamentos, cursos, consultorias
  fotos: string[];
  video?: string;
  preco: number;
  unidade: string; // cx, kg, un
  estoque: number;
  prazoEnvio: string;
  cidade: string;
  estado: string;
  segmentos: string[]; // bar, burger, sushi
  premiumBoost: boolean;
  avaliacaoMedia: number;
  totalAvaliacoes: number;
  views: number;
  cliques: number;
  criadoEm: Date;
}

export interface LojaMarket {
  id: string;
  usuarioId: string;
  nome: string;
  descricao: string;
  logo?: string;
  capa?: string;
  verificada: boolean;
  avaliacaoMedia: number;
  totalVendas: number;
  cidade: string;
  estado: string;
  criadoEm: Date;
}

export interface AvaliacaoMarket {
  id: string;
  produtoId: string;
  compradorId: string;
  nota: number; // 1-5
  comentario: string;
  fotos: string[];
  criadoEm: Date;
}

export interface Carrinho {
  id: string;
  usuarioId: string;
  itens: ItemCarrinho[];
  total: number;
  atualizadoEm: Date;
}

export interface ItemCarrinho {
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface Pedido {
  id: string;
  compradorId: string;
  vendedorId: string;
  itens: ItemCarrinho[];
  subtotal: number;
  taxaMarketplace: number;
  frete: number;
  total: number;
  status: 'pendente' | 'em_preparo' | 'enviado' | 'concluido' | 'cancelado';
  pagamento: PagamentoMock;
  envio: InfoEnvio;
  mensagens: MensagemPedido[];
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface PagamentoMock {
  id: string;
  metodo: 'pix' | 'cartao' | 'boleto';
  status: 'pendente' | 'aprovado' | 'recusado';
  valor: number;
  dataProcessamento?: Date;
}

export interface InfoEnvio {
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  rastreio?: string;
  previsaoEntrega?: Date;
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

export interface Curso {
  id: string;
  titulo: string;
  descricao: string;
  categoria: string;
  nivel: NivelCurso;
  instrutorId: string;
  capa: string;
  duracao: number; // minutos
  aulas: Aula[];
  premium: boolean;
  preco?: number;
  avaliacaoMedia: number;
  totalAlunos: number;
  criadoEm: Date;
}

export interface Aula {
  id: string;
  cursoId: string;
  titulo: string;
  descricao: string;
  ordem: number;
  videoUrl: string;
  duracao: number; // minutos
  materiais: MaterialAula[];
  transcricao?: string;
  quiz?: Quiz;
}

export interface MaterialAula {
  id: string;
  titulo: string;
  tipo: 'pdf' | 'doc' | 'planilha' | 'link';
  url: string;
}

export interface Quiz {
  id: string;
  aulaId: string;
  perguntas: PerguntaQuiz[];
  notaMinima: number;
}

export interface PerguntaQuiz {
  id: string;
  pergunta: string;
  opcoes: string[];
  respostaCorreta: number; // índice
}

export interface Matricula {
  id: string;
  usuarioId: string;
  cursoId: string;
  progresso: number; // 0-100
  aulasCompletas: string[]; // aulaIds
  certificadoEmitido: boolean;
  certificadoId?: string;
  dataMatricula: Date;
  dataUltimoAcesso: Date;
}

export interface ProgressoAula {
  id: string;
  matriculaId: string;
  aulaId: string;
  completa: boolean;
  tempoAssistido: number; // segundos
  quizNota?: number;
  atualizadoEm: Date;
}

export interface Certificado {
  id: string;
  usuarioId: string;
  cursoId: string;
  dataEmissao: Date;
  codigo: string; // código único de verificação
  pdfUrl: string;
}

export interface Trilha {
  id: string;
  titulo: string;
  descricao: string;
  cursos: string[]; // cursoIds em ordem
  capa: string;
  premium: boolean;
  criadoEm: Date;
}

// ============= ANÚNCIOS =============
export type ObjetivoAnuncio = 'visitas_produto' | 'seguidores' | 'leads';
export type StatusAnuncio = 'rascunho' | 'em_revisao' | 'aprovado' | 'ativo' | 'pausado' | 'concluido' | 'rejeitado';

export interface Anuncio {
  id: string;
  anuncianteId: string;
  objetivo: ObjetivoAnuncio;
  titulo: string;
  descricao: string;
  criativo: string; // URL imagem/vídeo
  destino: string; // URL ou ID do post/produto/perfil
  tipoDestino: 'post' | 'produto' | 'perfil';
  publico: PublicoAlvo;
  orcamentoDiario: number;
  orcamentoTotal: number;
  gastoAtual: number;
  duracao: number; // dias
  dataInicio: Date;
  dataFim: Date;
  status: StatusAnuncio;
  metricas: MetricasAnuncio;
  criadoEm: Date;
}

export interface PublicoAlvo {
  cidades: string[];
  estados: string[];
  segmentos: string[]; // bar, burger, sushi
  papeis: UserRole[];
}

export interface MetricasAnuncio {
  impressoes: number;
  cliques: number;
  ctr: number; // click-through rate
  cpc: number; // custo por clique
  cpm: number; // custo por mil impressões
  conversoes: number;
  atualizadoEm: Date;
}

export interface BillingEvent {
  id: string;
  usuarioId: string;
  tipo: 'assinatura' | 'anuncio' | 'marketplace' | 'curso';
  descricao: string;
  valor: number;
  status: 'pendente' | 'processado' | 'falhou';
  criadoEm: Date;
}

// ============= MODERAÇÃO =============
export type TipoDenuncia = 'spam' | 'ofensivo' | 'enganoso' | 'outro';
export type StatusDenuncia = 'pendente' | 'em_analise' | 'resolvida' | 'rejeitada';

export interface Denuncia {
  id: string;
  denuncianteId: string;
  tipo: TipoDenuncia;
  alvoTipo: 'post' | 'comentario' | 'usuario' | 'produto';
  alvoId: string;
  motivo: string;
  status: StatusDenuncia;
  moderadorId?: string;
  acaoTomada?: string;
  criadoEm: Date;
  resolvidoEm?: Date;
}

export interface Bloqueio {
  id: string;
  usuarioId: string;
  bloqueadoId: string;
  criadoEm: Date;
}

export interface Advertencia {
  id: string;
  usuarioId: string;
  moderadorId: string;
  motivo: string;
  gravidade: 'leve' | 'media' | 'grave';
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
  | 'curso' 
  | 'anuncio';

export interface NotificacaoComunidade {
  id: string;
  usuarioId: string;
  tipo: TipoNotificacao;
  titulo: string;
  corpo: string;
  link?: string;
  lida: boolean;
  criadoEm: Date;
}

export interface PreferenciasNotificacao {
  usuarioId: string;
  mencoes: boolean;
  respostas: boolean;
  curtidas: boolean;
  seguidores: boolean;
  convitesGrupo: boolean;
  pedidos: boolean;
  cursos: boolean;
  anuncios: boolean;
}

// ============= LIMITES & QUOTAS =============
export interface LimitesUsuario {
  usuarioId: string;
  plano: PlanType;
  videosUsadosMes: number;
  videosMaxMes: number;
  postsUsadosMes: number;
  postsMaxMes: number;
  anunciosAtivos: number;
  anunciosMaxAtivos: number;
  resetEm: Date;
}
