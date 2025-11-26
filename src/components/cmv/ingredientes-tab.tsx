"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit, Trash2, Search, TrendingUp, TrendingDown, History, MessageSquare } from 'lucide-react';
import { Ingrediente, UnidadeMedida } from '@/lib/types';
import { saveIngredientes, deleteIngrediente } from '@/lib/storage';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface IngredientesTabProps {
  ingredientes: Ingrediente[];
  setIngredientes: (ingredientes: Ingrediente[]) => void;
}

export default function IngredientesTab({ ingredientes, setIngredientes }: IngredientesTabProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [historicoOpen, setHistoricoOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIngrediente, setSelectedIngrediente] = useState<Ingrediente | null>(null);
  const [filtroFornecedor, setFiltroFornecedor] = useState<string>('todos');
  const [filtroPeriodo, setFiltroPeriodo] = useState<string>('todos');
  const [novaAnotacao, setNovaAnotacao] = useState('');
  
  const [formData, setFormData] = useState({
    nome: '',
    unidadeMedida: 'kg' as UnidadeMedida,
    precoCompra: '',
    quantidadeComprada: '',
    fornecedor: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.precoCompra || !formData.quantidadeComprada) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    const precoCompra = parseFloat(formData.precoCompra);
    const quantidadeComprada = parseFloat(formData.quantidadeComprada);

    if (precoCompra <= 0 || quantidadeComprada <= 0) {
      toast.error('Preço e quantidade devem ser maiores que zero');
      return;
    }

    const novoIngrediente: Ingrediente = {
      id: editingId || Date.now().toString(),
      nome: formData.nome,
      unidadeMedida: formData.unidadeMedida,
      precoCompra,
      quantidadeComprada,
      fornecedor: formData.fornecedor || undefined,
      dataAtualizacao: new Date().toISOString(),
      historicoPrecos: editingId
        ? ingredientes.find(i => i.id === editingId)?.historicoPrecos || []
        : [],
    };

    // Adicionar ao histórico se for edição e preço mudou
    if (editingId) {
      const ingredienteAntigo = ingredientes.find(i => i.id === editingId);
      if (ingredienteAntigo && ingredienteAntigo.precoCompra !== precoCompra) {
        novoIngrediente.historicoPrecos = [
          ...(novoIngrediente.historicoPrecos || []),
          {
            data: ingredienteAntigo.dataAtualizacao,
            preco: ingredienteAntigo.precoCompra,
          },
        ];
      }
    }

    let novosIngredientes;
    if (editingId) {
      novosIngredientes = ingredientes.map(i => i.id === editingId ? novoIngrediente : i);
      toast.success('Ingrediente atualizado com sucesso!');
    } else {
      novosIngredientes = [...ingredientes, novoIngrediente];
      toast.success('Ingrediente cadastrado com sucesso!');
    }

    saveIngredientes(novosIngredientes);
    setIngredientes(novosIngredientes);
    resetForm();
  };

  const handleEdit = (ingrediente: Ingrediente) => {
    setEditingId(ingrediente.id);
    setFormData({
      nome: ingrediente.nome,
      unidadeMedida: ingrediente.unidadeMedida,
      precoCompra: ingrediente.precoCompra.toString(),
      quantidadeComprada: ingrediente.quantidadeComprada.toString(),
      fornecedor: ingrediente.fornecedor || '',
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este ingrediente?')) {
      deleteIngrediente(id);
      setIngredientes(ingredientes.filter(i => i.id !== id));
      toast.success('Ingrediente excluído com sucesso!');
    }
  };

  const handleViewHistorico = (ingrediente: Ingrediente) => {
    setSelectedIngrediente(ingrediente);
    setHistoricoOpen(true);
  };

  const handleAddAnotacao = () => {
    if (!novaAnotacao.trim() || !selectedIngrediente) return;

    const ingredienteAtualizado = {
      ...selectedIngrediente,
      historicoPrecos: [
        ...(selectedIngrediente.historicoPrecos || []),
        {
          data: new Date().toISOString(),
          preco: selectedIngrediente.precoCompra,
          anotacao: novaAnotacao,
        },
      ],
    };

    const novosIngredientes = ingredientes.map(i =>
      i.id === selectedIngrediente.id ? ingredienteAtualizado : i
    );

    saveIngredientes(novosIngredientes);
    setIngredientes(novosIngredientes);
    setSelectedIngrediente(ingredienteAtualizado);
    setNovaAnotacao('');
    toast.success('Anotação adicionada!');
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      unidadeMedida: 'kg',
      precoCompra: '',
      quantidadeComprada: '',
      fornecedor: '',
    });
    setEditingId(null);
    setDialogOpen(false);
  };

  // Obter fornecedores únicos
  const fornecedores = Array.from(new Set(ingredientes.map(i => i.fornecedor).filter(Boolean))) as string[];

  // Filtrar ingredientes
  const ingredientesFiltrados = ingredientes.filter(ing => {
    const matchSearch = ing.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ing.fornecedor?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchFornecedor = filtroFornecedor === 'todos' || ing.fornecedor === filtroFornecedor;
    
    return matchSearch && matchFornecedor;
  });

  const calcularVariacaoPreco = (ingrediente: Ingrediente) => {
    if (!ingrediente.historicoPrecos || ingrediente.historicoPrecos.length === 0) {
      return null;
    }
    const precoAnterior = ingrediente.historicoPrecos[ingrediente.historicoPrecos.length - 1].preco;
    const variacao = ((ingrediente.precoCompra - precoAnterior) / precoAnterior) * 100;
    return variacao;
  };

  // Preparar dados do gráfico de histórico
  const prepararDadosGrafico = (ingrediente: Ingrediente) => {
    const historico = ingrediente.historicoPrecos || [];
    const dados = [
      ...historico.map(h => ({
        data: new Date(h.data).toLocaleDateString('pt-BR'),
        preco: h.preco,
        anotacao: h.anotacao,
      })),
      {
        data: new Date(ingrediente.dataAtualizacao).toLocaleDateString('pt-BR'),
        preco: ingrediente.precoCompra,
        anotacao: undefined,
      },
    ];
    return dados;
  };

  // Filtrar histórico por período
  const filtrarHistoricoPorPeriodo = (dados: any[]) => {
    if (filtroPeriodo === 'todos') return dados;
    
    const hoje = new Date();
    const dataLimite = new Date();
    
    switch (filtroPeriodo) {
      case '7dias':
        dataLimite.setDate(hoje.getDate() - 7);
        break;
      case '30dias':
        dataLimite.setDate(hoje.getDate() - 30);
        break;
      case '90dias':
        dataLimite.setDate(hoje.getDate() - 90);
        break;
      default:
        return dados;
    }
    
    return dados.filter(d => {
      const [dia, mes, ano] = d.data.split('/');
      const dataItem = new Date(parseInt(ano), parseInt(mes) - 1, parseInt(dia));
      return dataItem >= dataLimite;
    });
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Ingredientes</CardTitle>
              <CardDescription>Gerencie seu estoque de ingredientes</CardDescription>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                  <Plus className="w-4 h-4" />
                  Novo Ingrediente
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingId ? 'Editar Ingrediente' : 'Novo Ingrediente'}
                  </DialogTitle>
                  <DialogDescription>
                    Preencha os dados do ingrediente
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="nome">Nome *</Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Ex: Tomate"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="unidade">Unidade *</Label>
                      <Select
                        value={formData.unidadeMedida}
                        onValueChange={(value) => setFormData({ ...formData, unidadeMedida: value as UnidadeMedida })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">Kg</SelectItem>
                          <SelectItem value="g">g</SelectItem>
                          <SelectItem value="L">L</SelectItem>
                          <SelectItem value="ml">ml</SelectItem>
                          <SelectItem value="unidade">Unidade</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="quantidade">Quantidade *</Label>
                      <Input
                        id="quantidade"
                        type="number"
                        step="0.01"
                        value={formData.quantidadeComprada}
                        onChange={(e) => setFormData({ ...formData, quantidadeComprada: e.target.value })}
                        placeholder="1.0"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="preco">Preço de Compra (R$) *</Label>
                    <Input
                      id="preco"
                      type="number"
                      step="0.01"
                      value={formData.precoCompra}
                      onChange={(e) => setFormData({ ...formData, precoCompra: e.target.value })}
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <Label htmlFor="fornecedor">Fornecedor</Label>
                    <Input
                      id="fornecedor"
                      value={formData.fornecedor}
                      onChange={(e) => setFormData({ ...formData, fornecedor: e.target.value })}
                      placeholder="Nome do fornecedor"
                    />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1">
                      {editingId ? 'Atualizar' : 'Cadastrar'}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetForm}>
                      Cancelar
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filtros */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar ingrediente ou fornecedor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filtroFornecedor} onValueChange={setFiltroFornecedor}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por fornecedor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Fornecedores</SelectItem>
                {fornecedores.map((f) => (
                  <SelectItem key={f} value={f}>{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tabela */}
          {ingredientesFiltrados.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchTerm ? 'Nenhum ingrediente encontrado' : 'Nenhum ingrediente cadastrado ainda'}
              </p>
            </div>
          ) : (
            <div className="rounded-lg border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead>Nome</TableHead>
                    <TableHead>Unidade</TableHead>
                    <TableHead>Quantidade</TableHead>
                    <TableHead>Preço Total</TableHead>
                    <TableHead>Preço Unit.</TableHead>
                    <TableHead>Variação</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ingredientesFiltrados.map((ingrediente) => {
                    const custoUnitario = ingrediente.precoCompra / ingrediente.quantidadeComprada;
                    const variacao = calcularVariacaoPreco(ingrediente);
                    
                    return (
                      <TableRow key={ingrediente.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                        <TableCell className="font-medium">{ingrediente.nome}</TableCell>
                        <TableCell>{ingrediente.unidadeMedida}</TableCell>
                        <TableCell>{ingrediente.quantidadeComprada}</TableCell>
                        <TableCell className="font-semibold text-blue-600 dark:text-blue-400">
                          {formatarMoeda(ingrediente.precoCompra)}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatarMoeda(custoUnitario)}/{ingrediente.unidadeMedida}
                        </TableCell>
                        <TableCell>
                          {variacao !== null && (
                            <div className={`flex items-center gap-1 text-sm ${variacao > 0 ? 'text-red-600' : 'text-green-600'}`}>
                              {variacao > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                              {Math.abs(variacao).toFixed(1)}%
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {ingrediente.fornecedor || '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewHistorico(ingrediente)}
                              title="Ver histórico"
                            >
                              <History className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(ingrediente)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(ingrediente.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Histórico de Preços */}
      <Dialog open={historicoOpen} onOpenChange={setHistoricoOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedIngrediente && (() => {
            const dadosGrafico = prepararDadosGrafico(selectedIngrediente);
            const dadosFiltrados = filtrarHistoricoPorPeriodo(dadosGrafico);

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-2">
                    <History className="w-6 h-6 text-blue-600" />
                    Histórico de Preços - {selectedIngrediente.nome}
                  </DialogTitle>
                  <DialogDescription>
                    Acompanhe a variação de preços ao longo do tempo
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Filtros */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <Label>Período</Label>
                      <Select value={filtroPeriodo} onValueChange={setFiltroPeriodo}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="todos">Todo o Período</SelectItem>
                          <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                          <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                          <SelectItem value="90dias">Últimos 90 dias</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {selectedIngrediente.fornecedor && (
                      <div className="flex-1">
                        <Label>Fornecedor</Label>
                        <Input value={selectedIngrediente.fornecedor} disabled />
                      </div>
                    )}
                  </div>

                  {/* Gráfico de Linha */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Variação de Preço</CardTitle>
                      <CardDescription>
                        Visualize como o preço mudou ao longo do tempo
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {dadosFiltrados.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">
                          Nenhum histórico disponível para o período selecionado
                        </p>
                      ) : (
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={dadosFiltrados}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="data" />
                            <YAxis />
                            <Tooltip
                              formatter={(value: number) => formatarMoeda(value)}
                              contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                              }}
                            />
                            <Line
                              type="monotone"
                              dataKey="preco"
                              stroke="#3b82f6"
                              strokeWidth={2}
                              dot={{ fill: '#3b82f6', r: 4 }}
                              activeDot={{ r: 6 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                    </CardContent>
                  </Card>

                  {/* Adicionar Anotação */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-purple-600" />
                        Adicionar Anotação
                      </CardTitle>
                      <CardDescription>
                        Registre observações sobre mudanças de preço
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Textarea
                          placeholder="Ex: Aumento devido à alta do dólar..."
                          value={novaAnotacao}
                          onChange={(e) => setNovaAnotacao(e.target.value)}
                          className="flex-1"
                          rows={2}
                        />
                        <Button onClick={handleAddAnotacao} disabled={!novaAnotacao.trim()}>
                          Adicionar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Lista de Histórico */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Histórico Detalhado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {/* Preço atual */}
                        <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-blue-600 dark:text-blue-400">Preço Atual</span>
                            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                              {formatarMoeda(selectedIngrediente.precoCompra)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Atualizado em {new Date(selectedIngrediente.dataAtualizacao).toLocaleDateString('pt-BR')}
                          </p>
                        </div>

                        {/* Histórico anterior */}
                        {selectedIngrediente.historicoPrecos && selectedIngrediente.historicoPrecos.length > 0 ? (
                          selectedIngrediente.historicoPrecos
                            .slice()
                            .reverse()
                            .map((h, index) => (
                              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-muted-foreground">
                                    {new Date(h.data).toLocaleDateString('pt-BR')}
                                  </span>
                                  <span className="font-bold text-gray-700 dark:text-gray-300">
                                    {formatarMoeda(h.preco)}
                                  </span>
                                </div>
                                {h.anotacao && (
                                  <div className="mt-2 p-2 bg-purple-50 dark:bg-purple-950 rounded text-sm">
                                    <p className="text-purple-700 dark:text-purple-300">{h.anotacao}</p>
                                  </div>
                                )}
                              </div>
                            ))
                        ) : (
                          <p className="text-center text-muted-foreground py-4">
                            Nenhum histórico anterior
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
