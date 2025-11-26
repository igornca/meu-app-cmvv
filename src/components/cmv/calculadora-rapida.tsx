"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, Plus, Trash2, TrendingUp } from 'lucide-react';
import { Ingrediente } from '@/lib/types';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

interface CalculadoraRapidaProps {
  ingredientes: Ingrediente[];
}

interface ItemCalculadora {
  ingredienteId: string;
  quantidade: number;
}

export default function CalculadoraRapida({ ingredientes }: CalculadoraRapidaProps) {
  const [itens, setItens] = useState<ItemCalculadora[]>([]);
  const [rendimento, setRendimento] = useState('1');
  const [novoItem, setNovoItem] = useState({
    ingredienteId: '',
    quantidade: '',
  });

  const handleAddItem = () => {
    if (!novoItem.ingredienteId || !novoItem.quantidade) {
      toast.error('Selecione um ingrediente e informe a quantidade');
      return;
    }

    const quantidade = parseFloat(novoItem.quantidade);
    if (quantidade <= 0) {
      toast.error('Quantidade deve ser maior que zero');
      return;
    }

    setItens([...itens, { ingredienteId: novoItem.ingredienteId, quantidade }]);
    setNovoItem({ ingredienteId: '', quantidade: '' });
    toast.success('Ingrediente adicionado!');
  };

  const handleRemoveItem = (index: number) => {
    setItens(itens.filter((_, i) => i !== index));
  };

  const handleLimpar = () => {
    setItens([]);
    setRendimento('1');
    setNovoItem({ ingredienteId: '', quantidade: '' });
    toast.success('Calculadora limpa!');
  };

  // Calcular CMV
  let cmvTotal = 0;
  const detalhes = itens.map(item => {
    const ingrediente = ingredientes.find(i => i.id === item.ingredienteId);
    if (!ingrediente) return null;

    const custoUnitario = ingrediente.precoCompra / ingrediente.quantidadeComprada;
    const custoTotal = custoUnitario * item.quantidade;
    cmvTotal += custoTotal;

    return {
      nome: ingrediente.nome,
      quantidade: item.quantidade,
      unidade: ingrediente.unidadeMedida,
      custoUnitario,
      custoTotal,
    };
  }).filter(Boolean);

  const rendimentoNum = parseFloat(rendimento) || 1;
  const cmvPorPorcao = cmvTotal / rendimentoNum;

  // Preços sugeridos
  const calcularPreco = (cmv: number, margem: number) => cmv / (1 - margem);
  const precosSugeridos = {
    margem30: calcularPreco(cmvPorPorcao, 0.30),
    margem40: calcularPreco(cmvPorPorcao, 0.40),
    margem50: calcularPreco(cmvPorPorcao, 0.50),
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Calculator className="w-6 h-6 text-cyan-500" />
            Calculadora Rápida de CMV
          </CardTitle>
          <CardDescription>
            Calcule o CMV sem salvar - ideal para testes e simulações
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Adicionar Ingrediente */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Adicionar Ingredientes</Label>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 sm:col-span-6">
                <Select
                  value={novoItem.ingredienteId}
                  onValueChange={(value) => setNovoItem({ ...novoItem, ingredienteId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um ingrediente" />
                  </SelectTrigger>
                  <SelectContent>
                    {ingredientes.map((ing) => (
                      <SelectItem key={ing.id} value={ing.id}>
                        {ing.nome} ({ing.unidadeMedida}) - {formatarMoeda(ing.precoCompra / ing.quantidadeComprada)}/{ing.unidadeMedida}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-8 sm:col-span-4">
                <Input
                  type="number"
                  step="0.01"
                  value={novoItem.quantidade}
                  onChange={(e) => setNovoItem({ ...novoItem, quantidade: e.target.value })}
                  placeholder="Quantidade"
                />
              </div>
              <div className="col-span-4 sm:col-span-2">
                <Button onClick={handleAddItem} className="w-full">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Lista de Ingredientes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Ingredientes Adicionados</Label>
              {itens.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleLimpar}>
                  Limpar Tudo
                </Button>
              )}
            </div>

            {itens.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Nenhum ingrediente adicionado ainda
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {detalhes.map((det, index) => {
                  if (!det) return null;
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm">{det.nome}</p>
                        <p className="text-xs text-muted-foreground">
                          {det.quantidade} {det.unidade} × {formatarMoeda(det.custoUnitario)} = {formatarMoeda(det.custoTotal)}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(index)}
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

          {/* Rendimento */}
          <div className="space-y-2">
            <Label htmlFor="rendimento">Rendimento (porções)</Label>
            <Input
              id="rendimento"
              type="number"
              step="1"
              min="1"
              value={rendimento}
              onChange={(e) => setRendimento(e.target.value)}
              placeholder="1"
            />
          </div>

          {/* Resultados */}
          {itens.length > 0 && (
            <div className="space-y-4 pt-6 border-t">
              <h3 className="text-lg font-semibold">Resultados</h3>

              {/* CMV */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">CMV Total</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{formatarMoeda(cmvTotal)}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">CMV por Porção</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{formatarMoeda(cmvPorPorcao)}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Preços Sugeridos */}
              <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                    Preços de Venda Sugeridos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                      <p className="text-sm text-muted-foreground mb-1">Margem 30%</p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {formatarMoeda(precosSugeridos.margem30)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Lucro: {formatarMoeda(precosSugeridos.margem30 - cmvPorPorcao)}
                      </p>
                    </div>

                    <div className="text-center p-4 bg-green-100 dark:bg-green-900 rounded-lg shadow-sm">
                      <p className="text-sm text-muted-foreground mb-1">Margem 40%</p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {formatarMoeda(precosSugeridos.margem40)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Lucro: {formatarMoeda(precosSugeridos.margem40 - cmvPorPorcao)}
                      </p>
                    </div>

                    <div className="text-center p-4 bg-green-200 dark:bg-green-800 rounded-lg shadow-sm">
                      <p className="text-sm text-muted-foreground mb-1">Margem 50%</p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {formatarMoeda(precosSugeridos.margem50)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Lucro: {formatarMoeda(precosSugeridos.margem50 - cmvPorPorcao)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Análise */}
              <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950 border-cyan-200 dark:border-cyan-800">
                <CardHeader>
                  <CardTitle className="text-base">💡 Análise Rápida</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>
                    <strong>Percentual do CMV (margem 40%):</strong>{' '}
                    {((cmvPorPorcao / precosSugeridos.margem40) * 100).toFixed(1)}%
                  </p>
                  <p>
                    <strong>Lucro por porção (margem 40%):</strong>{' '}
                    {formatarMoeda(precosSugeridos.margem40 - cmvPorPorcao)}
                  </p>
                  <p>
                    <strong>Lucro total (margem 40%):</strong>{' '}
                    {formatarMoeda((precosSugeridos.margem40 - cmvPorPorcao) * rendimentoNum)}
                  </p>
                  {((cmvPorPorcao / precosSugeridos.margem40) * 100) > 35 && (
                    <p className="text-orange-600 dark:text-orange-400 font-medium">
                      ⚠️ Atenção: CMV acima de 35% do preço de venda. Considere revisar os ingredientes ou aumentar o preço.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
