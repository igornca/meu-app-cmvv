// Gerenciamento de armazenamento local

import { Ingrediente, Receita, CustoFixo, Configuracoes, Fornecedor, Notificacao } from './types';

const STORAGE_KEYS = {
  INGREDIENTES: 'cmv_ingredientes',
  RECEITAS: 'cmv_receitas',
  CUSTOS_FIXOS: 'cmv_custos_fixos',
  CONFIGURACOES: 'cmv_configuracoes',
  FORNECEDORES: 'cmv_fornecedores',
  NOTIFICACOES: 'cmv_notificacoes',
};

// Ingredientes
export const getIngredientes = (): Ingrediente[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.INGREDIENTES);
  return data ? JSON.parse(data) : [];
};

export const saveIngredientes = (ingredientes: Ingrediente[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.INGREDIENTES, JSON.stringify(ingredientes));
};

export const addIngrediente = (ingrediente: Ingrediente): void => {
  const ingredientes = getIngredientes();
  ingredientes.push(ingrediente);
  saveIngredientes(ingredientes);
};

export const updateIngrediente = (id: string, ingrediente: Ingrediente): void => {
  const ingredientes = getIngredientes();
  const index = ingredientes.findIndex(i => i.id === id);
  if (index !== -1) {
    ingredientes[index] = ingrediente;
    saveIngredientes(ingredientes);
  }
};

export const deleteIngrediente = (id: string): void => {
  const ingredientes = getIngredientes();
  const filtered = ingredientes.filter(i => i.id !== id);
  saveIngredientes(filtered);
};

// Receitas
export const getReceitas = (): Receita[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.RECEITAS);
  return data ? JSON.parse(data) : [];
};

export const saveReceitas = (receitas: Receita[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.RECEITAS, JSON.stringify(receitas));
};

export const addReceita = (receita: Receita): void => {
  const receitas = getReceitas();
  receitas.push(receita);
  saveReceitas(receitas);
};

export const updateReceita = (id: string, receita: Receita): void => {
  const receitas = getReceitas();
  const index = receitas.findIndex(r => r.id === id);
  if (index !== -1) {
    receitas[index] = receita;
    saveReceitas(receitas);
  }
};

export const deleteReceita = (id: string): void => {
  const receitas = getReceitas();
  const filtered = receitas.filter(r => r.id !== id);
  saveReceitas(filtered);
};

// Custos Fixos
export const getCustosFixos = (): CustoFixo[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOS_FIXOS);
  return data ? JSON.parse(data) : [];
};

export const saveCustosFixos = (custos: CustoFixo[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.CUSTOS_FIXOS, JSON.stringify(custos));
};

// Configurações
export const getConfiguracoes = (): Configuracoes | null => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEYS.CONFIGURACOES);
  return data ? JSON.parse(data) : null;
};

export const saveConfiguracoes = (config: Configuracoes): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.CONFIGURACOES, JSON.stringify(config));
};

// Fornecedores
export const getFornecedores = (): Fornecedor[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.FORNECEDORES);
  return data ? JSON.parse(data) : [];
};

export const saveFornecedores = (fornecedores: Fornecedor[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.FORNECEDORES, JSON.stringify(fornecedores));
};

export const addFornecedor = (fornecedor: Fornecedor): void => {
  const fornecedores = getFornecedores();
  fornecedores.push(fornecedor);
  saveFornecedores(fornecedores);
};

export const updateFornecedor = (id: string, fornecedor: Fornecedor): void => {
  const fornecedores = getFornecedores();
  const index = fornecedores.findIndex(f => f.id === id);
  if (index !== -1) {
    fornecedores[index] = fornecedor;
    saveFornecedores(fornecedores);
  }
};

export const deleteFornecedor = (id: string): void => {
  const fornecedores = getFornecedores();
  const filtered = fornecedores.filter(f => f.id !== id);
  saveFornecedores(filtered);
};

// Notificações
export const getNotificacoes = (): Notificacao[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.NOTIFICACOES);
  return data ? JSON.parse(data) : [];
};

export const saveNotificacoes = (notificacoes: Notificacao[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.NOTIFICACOES, JSON.stringify(notificacoes));
};

export const addNotificacao = (notificacao: Notificacao): void => {
  const notificacoes = getNotificacoes();
  notificacoes.unshift(notificacao); // Adiciona no início
  saveNotificacoes(notificacoes);
};

export const marcarNotificacaoLida = (id: string): void => {
  const notificacoes = getNotificacoes();
  const index = notificacoes.findIndex(n => n.id === id);
  if (index !== -1) {
    notificacoes[index].lida = true;
    saveNotificacoes(notificacoes);
  }
};

export const marcarTodasLidas = (): void => {
  const notificacoes = getNotificacoes();
  notificacoes.forEach(n => n.lida = true);
  saveNotificacoes(notificacoes);
};

export const deleteNotificacao = (id: string): void => {
  const notificacoes = getNotificacoes();
  const filtered = notificacoes.filter(n => n.id !== id);
  saveNotificacoes(filtered);
};

// Importar/Exportar dados
export const exportarDados = () => {
  const dados = {
    ingredientes: getIngredientes(),
    receitas: getReceitas(),
    custosFixos: getCustosFixos(),
    configuracoes: getConfiguracoes(),
    fornecedores: getFornecedores(),
    notificacoes: getNotificacoes(),
    dataExportacao: new Date().toISOString(),
  };
  
  const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cmv-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importarDados = (file: File): Promise<void> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const dados = JSON.parse(e.target?.result as string);
        if (dados.ingredientes) saveIngredientes(dados.ingredientes);
        if (dados.receitas) saveReceitas(dados.receitas);
        if (dados.custosFixos) saveCustosFixos(dados.custosFixos);
        if (dados.configuracoes) saveConfiguracoes(dados.configuracoes);
        if (dados.fornecedores) saveFornecedores(dados.fornecedores);
        if (dados.notificacoes) saveNotificacoes(dados.notificacoes);
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
};
