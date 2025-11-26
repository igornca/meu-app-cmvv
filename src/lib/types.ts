// Tipos para o sistema de CMV

export type UnidadeMedida = 'kg' | 'g' | 'L' | 'ml' | 'unidade';

export type CategoriaReceita = 'entrada' | 'prato-principal' | 'sobremesa' | 'bebida';

export interface Ingrediente {
  id: string;
  nome: string;
  unidadeMedida: UnidadeMedida;
  precoCompra: number;
  quantidadeComprada: number;
  fornecedor?: string;
  dataAtualizacao: string;
  historicoPrecos?: { data: string; preco: number; anotacao?: string }[];
}

export interface IngredienteReceita {
  ingredienteId: string;
  quantidade: number;
}

export interface Receita {
  id: string;
  nome: string;
  categoria: CategoriaReceita;
  ingredientes: IngredienteReceita[];
  rendimento: number;
  fotoUrl?: string;
  dataCriacao: string;
}

export interface CalculoCMV {
  cmvTotal: number;
  cmvPorPorcao: number;
  margens: {
    margem30: number;
    margem40: number;
    margem50: number;
  };
  precosSugeridos: {
    margem30: number;
    margem40: number;
    margem50: number;
  };
  detalhesIngredientes: {
    nome: string;
    quantidade: number;
    unidade: string;
    custoUnitario: number;
    custoTotal: number;
  }[];
}

export interface CustoFixo {
  id: string;
  nome: string;
  valor: number;
  tipo: 'mensal' | 'diario' | 'por-prato';
}

export interface Configuracoes {
  // Tema
  darkMode: boolean;
  
  // Margens de lucro padrão
  margemPadrao1: number;
  margemPadrao2: number;
  margemPadrao3: number;
  
  // Alertas
  alertaCMVAlto: boolean;
  limiteCMVAlto: number;
  alertaAumentoPreco: boolean;
  percentualAumentoPreco: number;
  
  // Preferências gerais
  moedaSimbolo: string;
  casasDecimais: number;
  autoSalvar: boolean;
}

// Novos tipos para as novas funcionalidades

export interface Fornecedor {
  id: string;
  nome: string;
  contato: string;
  email?: string;
  telefone?: string;
  endereco?: string;
  ingredientesFornecidos: string[]; // IDs dos ingredientes
  dataCadastro: string;
  observacoes?: string;
}

export interface Notificacao {
  id: string;
  tipo: 'alerta-cmv' | 'aumento-preco' | 'novo-relatorio' | 'sistema';
  titulo: string;
  mensagem: string;
  data: string;
  lida: boolean;
  prioridade: 'baixa' | 'media' | 'alta';
  link?: string;
}
