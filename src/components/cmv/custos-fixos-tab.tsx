"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Zap, 
  Plus, 
  Trash2, 
  Edit, 
  Save,
  X,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';
import { CustoFixo } from '@/lib/types';
import { getCustosFixos, saveCustosFixos } from '@/lib/storage';
import { formatarMoeda } from '@/lib/cmv-calculator';

export default function CustosFixosTab() {
  const [custos, setCustos] = useState<CustoFixo[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<CustoFixo>>({
    nome: '',
    valor: 0,
    tipo: 'mensal',
  });

  useEffect(() => {
    setCustos(getCustosFixos());
  }, []);

  const handleSave = () => {
    if (!formData.nome || !formData.valor || formData.valor <= 0) {
      toast.error('Preencha todos os campos corretamente');
      return;
    }

    if (editingId) {
      // Editar
      const updated = custos.map(c => 
        c.id === editingId 
          ? { ...c, ...formData } as CustoFixo
          : c
      );
      setCustos(updated);
      saveCustosFixos(updated);
      toast.success('Custo fixo atualizado!');
    } else {
      // Adicionar
      const novoCusto: CustoFixo = {
        id: Date.now().toString(),
        nome: formData.nome!,
        valor: formData.valor!,
        tipo: formData.tipo as 'mensal' | 'diario' | 'por-prato',
      };
      const updated = [...custos, novoCusto];
      setCustos(updated);
      saveCustosFixos(updated);
      toast.success('Custo fixo adicionado!');
    }

    resetForm();
  };

  const handleEdit = (custo: CustoFixo) => {
    setFormData(custo);
    setEditingId(custo.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    const updated = custos.filter(c => c.id !== id);
    setCustos(updated);
    saveCustosFixos(updated);
    toast.success('Custo fixo removido!');
  };

  const resetForm = () => {
    setFormData({ nome: '', valor: 0, tipo: 'mensal' });
    setIsAdding(false);
    setEditingId(null);
  };

  const getTipoLabel = (tipo: string) => {
    const labels = {
      'mensal': 'Mensal',
      'diario': 'Diário',
      'por-prato': 'Por Prato',
    };
    return labels[tipo as keyof typeof labels] || tipo;
  };

  const totalMensal = custos.filter(c => c.tipo === 'mensal').reduce((acc, c) => acc + c.valor, 0);
  const totalDiario = custos.filter(c => c.tipo === 'diario').reduce((acc, c) => acc + c.valor, 0);
  const totalPorPrato = custos.filter(c => c.tipo === 'por-prato').reduce((acc, c) => acc + c.valor, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Zap className="w-8 h-8 text-yellow-500" />
            Custos Fixos
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gerencie custos operacionais (gás, energia, aluguel, etc.)
          </p>
        </div>
        
        {!isAdding && (
          <Button
            onClick={() => setIsAdding(true)}
            className="gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
          >
            <Plus className="w-4 h-4" />
            Adicionar Custo
          </Button>
        )}
      </div>

      {/* Resumo */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-2 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total Mensal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {formatarMoeda(totalMensal)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total Diário
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {formatarMoeda(totalDiario)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total Por Prato
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {formatarMoeda(totalPorPrato)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Formulário */}
      {isAdding && (
        <Card className="border-2 border-yellow-200 dark:border-yellow-800">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{editingId ? 'Editar Custo Fixo' : 'Novo Custo Fixo'}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetForm}
              >
                <X className="w-4 h-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Custo *</Label>
                <Input
                  id="nome"
                  placeholder="Ex: Energia elétrica"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="valor">Valor (R$) *</Label>
                <Input
                  id="valor"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.valor}
                  onChange={(e) => setFormData({ ...formData, valor: parseFloat(e.target.value) || 0 })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo de Custo *</Label>
                <Select
                  value={formData.tipo}
                  onValueChange={(value) => setFormData({ ...formData, tipo: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mensal">Mensal</SelectItem>
                    <SelectItem value="diario">Diário</SelectItem>
                    <SelectItem value="por-prato">Por Prato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                💡 <strong>Dica:</strong> Custos "Por Prato" são automaticamente incluídos no cálculo do CMV de cada receita.
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                className="gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Atualizar' : 'Salvar'}
              </Button>
              <Button
                variant="outline"
                onClick={resetForm}
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Custos */}
      <Card>
        <CardHeader>
          <CardTitle>Custos Cadastrados</CardTitle>
          <CardDescription>
            {custos.length} custo{custos.length !== 1 ? 's' : ''} fixo{custos.length !== 1 ? 's' : ''} cadastrado{custos.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {custos.length === 0 ? (
            <div className="text-center py-12">
              <Zap className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 mb-2">
                Nenhum custo fixo cadastrado
              </p>
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Adicione custos operacionais como energia, gás, aluguel, etc.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {custos.map((custo) => (
                <div
                  key={custo.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-2 rounded-lg">
                      <DollarSign className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {custo.nome}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {getTipoLabel(custo.tipo)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatarMoeda(custo.valor)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(custo)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(custo.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Informações Adicionais */}
      <Card className="border-2 border-yellow-200 dark:border-yellow-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
            <TrendingUp className="w-5 h-5" />
            Como os Custos Fixos Afetam o CMV
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">Custos Mensais</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              São custos que você paga todo mês (energia, aluguel, internet). Úteis para análise de custos totais do restaurante.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">Custos Diários</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Custos que variam por dia de operação (gás, água). Ajudam a calcular o custo operacional diário.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">Custos Por Prato</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              São automaticamente adicionados ao CMV de cada receita. Exemplo: custo de embalagem, guardanapo, etc.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
