"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowLeft,
  MinusCircle,
  TrendingDown,
  Calendar,
  DollarSign,
  Upload,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

export default function SaidasPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    data: new Date().toISOString().split('T')[0],
    valor: '',
    descricao: '',
    categoria: 'variavel',
    subcategoria: 'insumos',
    receitaVinculada: ''
  });

  const saidas = [
    { id: 1, data: '2024-01-15', valor: 450, descricao: 'Compra de pão', categoria: 'variavel', subcategoria: 'insumos' },
    { id: 2, data: '2024-01-14', valor: 280, descricao: 'Energia elétrica', categoria: 'fixa', subcategoria: 'energia' },
    { id: 3, data: '2024-01-13', valor: 320, descricao: 'Taxas iFood', categoria: 'variavel', subcategoria: 'delivery' },
    { id: 4, data: '2024-01-12', valor: 1200, descricao: 'Aluguel', categoria: 'fixa', subcategoria: 'aluguel' },
    { id: 5, data: '2024-01-11', valor: 180, descricao: 'Compra de queijo', categoria: 'variavel', subcategoria: 'insumos' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Saída registrada com sucesso!');
    setFormData({
      data: new Date().toISOString().split('T')[0],
      valor: '',
      descricao: '',
      categoria: 'variavel',
      subcategoria: 'insumos',
      receitaVinculada: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/fluxo-caixa')}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-red-500 to-orange-600 p-2 rounded-xl">
                <TrendingDown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Registro de Saídas
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Registre gastos fixos e variáveis
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Alertas e Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alerta */}
            <Card className="border-orange-200 dark:border-orange-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                  <AlertTriangle className="w-5 h-5" />
                  Alerta de Inteligência
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    ⚠️ Suas despesas com insumos aumentaram 18% neste mês.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Insight */}
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Lightbulb className="w-5 h-5" />
                  Insight IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    💡 Sua conta de energia representa 7% do faturamento — tente reduzir para 5%.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulário de Registro */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MinusCircle className="w-5 h-5" />
                Nova Saída
              </CardTitle>
              <CardDescription>
                Registre uma nova saída de dinheiro
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Data */}
                  <div className="space-y-2">
                    <Label htmlFor="data" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Data
                    </Label>
                    <Input
                      id="data"
                      type="date"
                      value={formData.data}
                      onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                      required
                    />
                  </div>

                  {/* Valor */}
                  <div className="space-y-2">
                    <Label htmlFor="valor" className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Valor
                    </Label>
                    <Input
                      id="valor"
                      type="number"
                      step="0.01"
                      placeholder="0,00"
                      value={formData.valor}
                      onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Descrição */}
                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    placeholder="Ex: compra de pão, energia elétrica"
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Categoria */}
                  <div className="space-y-2">
                    <Label htmlFor="categoria">Categoria</Label>
                    <select
                      id="categoria"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      value={formData.categoria}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    >
                      <option value="fixa">Despesa Fixa</option>
                      <option value="variavel">Despesa Variável</option>
                    </select>
                  </div>

                  {/* Subcategoria */}
                  <div className="space-y-2">
                    <Label htmlFor="subcategoria">Subcategoria</Label>
                    <select
                      id="subcategoria"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      value={formData.subcategoria}
                      onChange={(e) => setFormData({ ...formData, subcategoria: e.target.value })}
                    >
                      {formData.categoria === 'fixa' ? (
                        <>
                          <option value="aluguel">Aluguel</option>
                          <option value="internet">Internet</option>
                          <option value="salarios">Salários</option>
                          <option value="energia">Energia</option>
                        </>
                      ) : (
                        <>
                          <option value="insumos">Insumos</option>
                          <option value="taxas">Taxas</option>
                          <option value="delivery">Delivery</option>
                          <option value="manutencao">Manutenção</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                {/* Vincular a Receita */}
                <div className="space-y-2">
                  <Label htmlFor="receitaVinculada">Vincular a Receita (opcional)</Label>
                  <Input
                    id="receitaVinculada"
                    placeholder="Nome da receita"
                    value={formData.receitaVinculada}
                    onChange={(e) => setFormData({ ...formData, receitaVinculada: e.target.value })}
                  />
                </div>

                {/* Upload de Comprovante */}
                <div className="space-y-2">
                  <Label htmlFor="comprovante" className="flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Upload de Comprovante (opcional)
                  </Label>
                  <Input
                    id="comprovante"
                    type="file"
                    accept="image/*,.pdf"
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700">
                  <MinusCircle className="w-4 h-4 mr-2" />
                  Registrar Saída
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Histórico de Saídas */}
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Saídas</CardTitle>
              <CardDescription>
                Últimas saídas registradas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {saidas.map((saida) => (
                  <div
                    key={saida.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {saida.descricao}
                      </p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                        <span>{new Date(saida.data).toLocaleDateString('pt-BR')}</span>
                        <span className={`px-2 py-1 rounded ${
                          saida.categoria === 'fixa' 
                            ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                            : 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
                        }`}>
                          {saida.categoria === 'fixa' ? 'Fixa' : 'Variável'}
                        </span>
                        <span>{saida.subcategoria}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-red-600 dark:text-red-400">
                        -{formatarMoeda(saida.valor)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
