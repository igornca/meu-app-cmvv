"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Search, AlertTriangle, TrendingUp, Check, DollarSign } from 'lucide-react';
import { Receita, Ingrediente, CustoFixo, CategoriaReceita, IngredienteReceita } from '@/lib/types';
import { saveReceitas, deleteReceita } from '@/lib/storage';
import { calcularCMV, formatarMoeda, verificarAlertaCMV } from '@/lib/cmv-calculator';
import { toast } from 'sonner';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ReceitasTabProps {
  receitas: Receita[];
  setReceitas: (receitas: Receita[]) => void;
  ingredientes: Ingrediente[];
  custosFixos: CustoFixo[];
}

export default function ReceitasTab({ receitas, setReceitas, ingredientes, custosFixos }: ReceitasTabProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReceita, setSelectedReceita] = useState<Receita | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [ingredienteSearch, setIngredienteSearch] = useState('');
  const [customMargins, setCustomMargins] = useState({ margem1: 30, margem2: 40, margem3: 50 });

  const [formData, setFormData] = useState({
    nome: '',
    categoria: 'prato-principal' as CategoriaReceita,
    rendimento: '',
    ingredientes: [] as IngredienteReceita[],
  });

  const [novoIngrediente, setNovoIngrediente] = useState({
    ingredienteId: '',
    quantidade: '',
  });

  // Filtrar ingredientes com autocompletar
  const ingredientesFiltrados = useMemo(() => {
    if (!ingredienteSearch) return ingredientes;
    return ingredientes.filter(ing =>
      ing.nome.toLowerCase().includes(ingredienteSearch.toLowerCase())
    );
  }, [ingredientes, ingredienteSearch]);

  // Calcular CMV em tempo real
  const cmvPreview = useMemo(() => {
    if (formData.ingredientes.length === 0 || !formData.rendimento) return null;
    
    const receitaTemp: Receita = {
      id: 'temp',
      nome: formData.nome || 'Prévia',
      categoria: formData.categoria,
      ingredientes: formData.ingredientes,
      rendimento: parseFloat(formData.rendimento) || 1,
      dataCriacao: new Date().toISOString(),
    };
    
    return calcularCMV(receitaTemp, ingredientes, custosFixos);
  }, [formData, ingredientes, custosFixos]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.rendimento || formData.ingredientes.length === 0) {
      toast.error('Preencha todos os campos obrigatórios e adicione pelo menos um ingrediente');
      return;
    }

    const rendimento = parseFloat(formData.rendimento);
    if (rendimento <= 0) {
      toast.error('Rendimento deve ser maior que zero');
      return;
    }

    const novaReceita: Receita = {
      id: editingId || Date.now().toString(),
      nome: formData.nome,
      categoria: formData.categoria,
      ingredientes: formData.ingredientes,
      rendimento,
      dataCriacao: editingId
        ? receitas.find(r => r.id === editingId)?.dataCriacao || new Date().toISOString()
        : new Date().toISOString(),
    };

    let novasReceitas;
    if (editingId) {
      novasReceitas = receitas.map(r => r.id === editingId ? novaReceita : r);
      toast.success('Receita atualizada com sucesso!');
    } else {
      novasReceitas = [...receitas, novaReceita];
      toast.success('Receita cadastrada com sucesso!');
    }

    saveReceitas(novasReceitas);
    setReceitas(novasReceitas);
    resetForm();
  };

  const handleAddIngrediente = () => {
    if (!novoIngrediente.ingredienteId || !novoIngrediente.quantidade) {
      toast.error('Selecione um ingrediente e informe a quantidade');
      return;
    }

    const quantidade = parseFloat(novoIngrediente.quantidade);
    if (quantidade <= 0) {
      toast.error('Quantidade deve ser maior que zero');
      return;
    }

    const jaExiste = formData.ingredientes.find(
      i => i.ingredienteId === novoIngrediente.ingredienteId
    );

    if (jaExiste) {
      toast.error('Este ingrediente já foi adicionado');
      return;
    }

    setFormData({
      ...formData,
      ingredientes: [
        ...formData.ingredientes,
        { ingredienteId: novoIngrediente.ingredienteId, quantidade },
      ],
    });

    setNovoIngrediente({ ingredienteId: '', quantidade: '' });
    setIngredienteSearch('');
    toast.success('Ingrediente adicionado!');
  };

  const handleRemoveIngrediente = (ingredienteId: string) => {
    setFormData({
      ...formData,
      ingredientes: formData.ingredientes.filter(i => i.ingredienteId !== ingredienteId),
    });
  };

  const handleEdit = (receita: Receita) => {
    setEditingId(receita.id);
    setFormData({
      nome: receita.nome,
      categoria: receita.categoria,
      rendimento: receita.rendimento.toString(),
      ingredientes: receita.ingredientes,
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta receita?')) {
      deleteReceita(id);
      setReceitas(receitas.filter(r => r.id !== id));
      toast.success('Receita excluída com sucesso!');
    }
  };

  const handleViewDetails = (receita: Receita) => {
    setSelectedReceita(receita);
    setCustomMargins({ margem1: 30, margem2: 40, margem3: 50 });
    setDetailsOpen(true);
  };

  const handleApplyPrice = (price: number) => {
    toast.success(`Preço de ${formatarMoeda(price)} aplicado com sucesso!`);
    // Aqui você pode adicionar lógica para salvar o preço aplicado
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      categoria: 'prato-principal',
      rendimento: '',
      ingredientes: [],
    });
    setNovoIngrediente({ ingredienteId: '', quantidade: '' });
    setIngredienteSearch('');
    setEditingId(null);
    setDialogOpen(false);
  };

  const receitasFiltradas = receitas.filter(receita =>
    receita.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    receita.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoriaLabel = (categoria: CategoriaReceita) => {
    const labels = {
      'entrada': 'Entrada',
      'prato-principal': 'Prato Principal',
      'sobremesa': 'Sobremesa',
      'bebida': 'Bebida',
    };
    return labels[categoria];
  };

  const getCategoriaColor = (categoria: CategoriaReceita) => {
    const colors = {
      'entrada': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
      'prato-principal': 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      'sobremesa': 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300',
      'bebida': 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
    };
    return colors[categoria];
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Receitas</CardTitle>
              <CardDescription>Gerencie suas receitas e calcule o CMV</CardDescription>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                  <Plus className="w-4 h-4" />
                  Nova Receita
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingId ? 'Editar Receita' : 'Nova Receita'}
                  </DialogTitle>
                  <DialogDescription>
                    Preencha os dados da receita e adicione os ingredientes
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Label htmlFor="nome">Nome da Receita *</Label>
                      <Input
                        id="nome"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Ex: Lasanha Bolonhesa"
                      />
                    </div>

                    <div>
                      <Label htmlFor="categoria">Categoria *</Label>
                      <Select
                        value={formData.categoria}
                        onValueChange={(value) => setFormData({ ...formData, categoria: value as CategoriaReceita })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="entrada">Entrada</SelectItem>
                          <SelectItem value="prato-principal">Prato Principal</SelectItem>
                          <SelectItem value="sobremesa">Sobremesa</SelectItem>
                          <SelectItem value="bebida">Bebida</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="rendimento">Rendimento (porções) *</Label>
                      <Input
                        id="rendimento"
                        type="number"
                        step="1"
                        min="1"
                        value={formData.rendimento}
                        onChange={(e) => setFormData({ ...formData, rendimento: e.target.value })}
                        placeholder="4"
                      />
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <Label className="text-base font-semibold mb-3 block">Ingredientes *</Label>
                    
                    {/* Seletor com autocompletar */}
                    <div className="grid grid-cols-12 gap-2 mb-3">
                      <div className="col-span-7">
                        <Input
                          placeholder="Buscar ingrediente..."
                          value={ingredienteSearch}
                          onChange={(e) => setIngredienteSearch(e.target.value)}
                          className="mb-2"
                        />
                        <Select
                          value={novoIngrediente.ingredienteId}
                          onValueChange={(value) => setNovoIngrediente({ ...novoIngrediente, ingredienteId: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um ingrediente" />
                          </SelectTrigger>
                          <SelectContent>
                            {ingredientesFiltrados.length === 0 ? (
                              <div className="p-2 text-sm text-muted-foreground">
                                Nenhum ingrediente encontrado
                              </div>
                            ) : (
                              ingredientesFiltrados.map((ing) => (
                                <SelectItem key={ing.id} value={ing.id}>
                                  {ing.nome} ({ing.unidadeMedida}) - {formatarMoeda(ing.precoCompra / ing.quantidadeComprada)}/{ing.unidadeMedida}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="col-span-3">
                        <Label className="text-xs mb-2 block">Quantidade</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={novoIngrediente.quantidade}
                          onChange={(e) => setNovoIngrediente({ ...novoIngrediente, quantidade: e.target.value })}
                          placeholder="Qtd"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-xs mb-2 block opacity-0">Add</Label>
                        <Button type="button" onClick={handleAddIngrediente} className="w-full">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {formData.ingredientes.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        Nenhum ingrediente adicionado
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {formData.ingredientes.map((ing) => {
                          const ingrediente = ingredientes.find(i => i.id === ing.ingredienteId);
                          if (!ingrediente) return null;
                          
                          const custoUnitario = ingrediente.precoCompra / ingrediente.quantidadeComprada;
                          const custoTotal = custoUnitario * ing.quantidade;

                          return (
                            <div
                              key={ing.ingredienteId}
                              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-sm">{ingrediente.nome}</p>
                                <p className="text-xs text-muted-foreground">
                                  {ing.quantidade} {ingrediente.unidadeMedida} × {formatarMoeda(custoUnitario)} = {formatarMoeda(custoTotal)}
                                </p>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveIngrediente(ing.ingredienteId)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Pré-visualização do CMV */}
                  {cmvPreview && (
                    <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-blue-600" />
                          Pré-visualização do CMV
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">CMV Total</p>
                            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                              {formatarMoeda(cmvPreview.cmvTotal)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">CMV/Porção</p>
                            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                              {formatarMoeda(cmvPreview.cmvPorPorcao)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Preço Sugerido</p>
                            <p className="text-lg font-bold text-green-600 dark:text-green-400">
                              {formatarMoeda(cmvPreview.precosSugeridos.margem40)}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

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
          {/* Busca */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar receita..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Grid de Receitas */}
          {receitasFiltradas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchTerm ? 'Nenhuma receita encontrada' : 'Nenhuma receita cadastrada ainda'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {receitasFiltradas.map((receita) => {
                const cmv = calcularCMV(receita, ingredientes, custosFixos);
                const alertaCMV = verificarAlertaCMV(cmv.cmvPorPorcao, cmv.precosSugeridos.margem40);

                return (
                  <Card
                    key={receita.id}
                    className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => handleViewDetails(receita)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{receita.nome}</CardTitle>
                          <Badge className={getCategoriaColor(receita.categoria)}>
                            {getCategoriaLabel(receita.categoria)}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Rendimento:</span>
                          <span className="font-medium">{receita.rendimento} porções</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">CMV/porção:</span>
                          <span className="font-bold text-blue-600 dark:text-blue-400">
                            {formatarMoeda(cmv.cmvPorPorcao)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Preço sugerido:</span>
                          <span className="font-bold text-green-600 dark:text-green-400">
                            {formatarMoeda(cmv.precosSugeridos.margem40)}
                          </span>
                        </div>
                        {alertaCMV && (
                          <div className="flex items-center gap-2 text-xs text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 p-2 rounded">
                            <AlertTriangle className="w-4 h-4" />
                            CMV acima de 35%
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2 mt-4 pt-4 border-t" onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleEdit(receita)}
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Editar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(receita.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Detalhes com CMV Detalhado */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedReceita && (() => {
            const cmv = calcularCMV(selectedReceita, ingredientes, custosFixos);
            
            // Dados para o gráfico de pizza
            const pieData = cmv.detalhesIngredientes.map((det, index) => ({
              name: det.nome,
              value: det.custoTotal,
              color: COLORS[index % COLORS.length],
            }));

            // Calcular preços com margens customizadas
            const precoCustom1 = cmv.cmvPorPorcao / (1 - customMargins.margem1 / 100);
            const precoCustom2 = cmv.cmvPorPorcao / (1 - customMargins.margem2 / 100);
            const precoCustom3 = cmv.cmvPorPorcao / (1 - customMargins.margem3 / 100);

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedReceita.nome}</DialogTitle>
                  <DialogDescription>
                    <Badge className={getCategoriaColor(selectedReceita.categoria)}>
                      {getCategoriaLabel(selectedReceita.categoria)}
                    </Badge>
                    <span className="ml-2">{selectedReceita.rendimento} porções</span>
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Resumo CMV */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">CMV Total</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {formatarMoeda(cmv.cmvTotal)}
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">CMV por Porção</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {formatarMoeda(cmv.cmvPorPorcao)}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Gráfico de Pizza - Proporção dos Ingredientes */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        Proporção de Custos por Ingrediente
                      </CardTitle>
                      <CardDescription>
                        Visualize quanto cada ingrediente representa no custo total
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value: number) => formatarMoeda(value)}
                            contentStyle={{
                              backgroundColor: 'rgba(255, 255, 255, 0.95)',
                              border: '1px solid #e5e7eb',
                              borderRadius: '8px',
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Margens Editáveis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                        Ajustar Margens de Lucro
                      </CardTitle>
                      <CardDescription>
                        Personalize as margens para calcular preços sugeridos
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <Label htmlFor="margem1" className="text-sm">Margem 1 (%)</Label>
                          <Input
                            id="margem1"
                            type="number"
                            min="0"
                            max="100"
                            value={customMargins.margem1}
                            onChange={(e) => setCustomMargins({ ...customMargins, margem1: parseFloat(e.target.value) || 0 })}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="margem2" className="text-sm">Margem 2 (%)</Label>
                          <Input
                            id="margem2"
                            type="number"
                            min="0"
                            max="100"
                            value={customMargins.margem2}
                            onChange={(e) => setCustomMargins({ ...customMargins, margem2: parseFloat(e.target.value) || 0 })}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="margem3" className="text-sm">Margem 3 (%)</Label>
                          <Input
                            id="margem3"
                            type="number"
                            min="0"
                            max="100"
                            value={customMargins.margem3}
                            onChange={(e) => setCustomMargins({ ...customMargins, margem3: parseFloat(e.target.value) || 0 })}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                          <CardContent className="pt-4">
                            <p className="text-sm text-muted-foreground mb-1">Margem {customMargins.margem1}%</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-3">
                              {formatarMoeda(precoCustom1)}
                            </p>
                            <Button
                              size="sm"
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => handleApplyPrice(precoCustom1)}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Aplicar
                            </Button>
                          </CardContent>
                        </Card>
                        <Card className="bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700">
                          <CardContent className="pt-4">
                            <p className="text-sm text-muted-foreground mb-1">Margem {customMargins.margem2}%</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-3">
                              {formatarMoeda(precoCustom2)}
                            </p>
                            <Button
                              size="sm"
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => handleApplyPrice(precoCustom2)}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Aplicar
                            </Button>
                          </CardContent>
                        </Card>
                        <Card className="bg-green-200 dark:bg-green-800 border-green-400 dark:border-green-600">
                          <CardContent className="pt-4">
                            <p className="text-sm text-muted-foreground mb-1">Margem {customMargins.margem3}%</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-3">
                              {formatarMoeda(precoCustom3)}
                            </p>
                            <Button
                              size="sm"
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => handleApplyPrice(precoCustom3)}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Aplicar
                            </Button>
                          </CardContent>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Detalhes dos Ingredientes */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Detalhamento dos Ingredientes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {cmv.detalhesIngredientes.map((det, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                              />
                              <div>
                                <p className="font-medium text-sm">{det.nome}</p>
                                <p className="text-xs text-muted-foreground">
                                  {det.quantidade} {det.unidade} × {formatarMoeda(det.custoUnitario)}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-blue-600 dark:text-blue-400">
                                {formatarMoeda(det.custoTotal)}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {((det.custoTotal / cmv.cmvTotal) * 100).toFixed(1)}%
                              </p>
                            </div>
                          </div>
                        ))}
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
