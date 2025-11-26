// Tipos para a comunidade social GastroHub

export interface Usuario {
  id: string;
  nome: string;
  handle: string;
  bio?: string;
  foto?: string;
  cidade?: string;
  plano: string; // 'Básico' | 'Pro' | 'Ultra'
  segmentos: string[];
  links_externos: string[];
  seguidores_count: number;
  seguindo_count: number;
  verificado_bool: boolean;
  criado_em: string;
}

export interface Post {
  id: string;
  autor_id: string;
  tipo: 'texto' | 'foto' | 'video' | 'link' | 'receita' | 'servico';
  titulo?: string;
  corpo?: string;
  midias: string[];
  duracao_seg?: number;
  tags: string[];
  hashtags: string[];
  visibilidade: 'publica' | 'seguidores';
  repost_de_post_id?: string;
  link_externo?: string;
  criado_em: string;
  // Dados calculados/populados
  autor?: Usuario;
  reacoes_count?: number;
  comentarios_count?: number;
  reposts_count?: number;
  user_reacao?: string;
  user_salvou?: boolean;
}

export interface Comentario {
  id: string;
  post_id: string;
  autor_id: string;
  corpo: string;
  midias: string[];
  criado_em: string;
  // Populadas
  autor?: Usuario;
}

export interface Reacao {
  id: string;
  post_id: string;
  autor_id: string;
  tipo: 'like' | 'aplausos' | 'insight';
  criado_em: string;
}

export interface Salvamento {
  id: string;
  post_id: string;
  usuario_id: string;
  criado_em: string;
}

export interface Seguidor {
  id: string;
  seguidor_id: string;
  seguido_id: string;
  criado_em: string;
}

export interface Grupo {
  id: string;
  nome: string;
  descricao?: string;
  privacidade: 'publico' | 'privado' | 'premium';
  admins: string[];
  membros_count: number;
  tags: string[];
  criado_em: string;
  // Populadas
  is_member?: boolean;
}

export interface TopicoForum {
  id: string;
  grupo_id?: string;
  autor_id: string;
  titulo: string;
  corpo: string;
  tags: string[];
  fixado_bool: boolean;
  criado_em: string;
  // Populadas
  autor?: Usuario;
  respostas_count?: number;
}

export interface RespostaForum {
  id: string;
  topico_id: string;
  autor_id: string;
  corpo: string;
  midias: string[];
  criado_em: string;
  // Populadas
  autor?: Usuario;
}

export interface AnuncioServico {
  id: string;
  autor_id: string;
  titulo: string;
  descricao?: string;
  categoria: string;
  cidade?: string;
  link_produto?: string;
  contato?: string;
  plano_minimo: 'pro';
  status: string;
  criado_em: string;
  // Populadas
  autor?: Usuario;
}

export interface Notificacao {
  id: string;
  usuario_id: string;
  tipo: string;
  titulo: string;
  corpo?: string;
  origem_ref: string; // 'post:123'
  lida_bool: boolean;
  criado_em: string;
}

export interface RelacaoLinkada {
  id: string;
  origem_tipo: string;
  origem_id: string;
  destino_tipo: string;
  destino_id: string;
}

export interface ModeracaoFlag {
  id: string;
  alvo_tipo: string;
  alvo_id: string;
  motivo: string;
  reporter_id: string;
  status: string;
  resolvido_por?: string;
  criado_em: string;
}

export interface AnalyticsSocial {
  dia: string;
  posts: number;
  comentarios: number;
  reacoes: number;
  compartilhamentos: number;
  tempo_medio_sessao: number;
  DAU: number;
  MAU: number;
}

// Tipos para UI
export interface FeedFilter {
  type: 'todos' | 'seguindo' | 'tendencias';
}

export interface ShareOptions {
  copiar_link: boolean;
  compartilhar_interno: boolean;
  compartilhar_externo: boolean;
}