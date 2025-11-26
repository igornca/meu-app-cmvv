"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowLeft,
  PlusCircle,
  TrendingUp,
  Calendar,
  DollarSign,
  Tag,
  CreditCard
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

export default function EntradasPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    data: new Date().toISOString().split('T')[0],
    valor: '',
    descricao: '',
    categoria: 'venda',
    formaPagamento: 'pix',
    tag: ''
  });

  // Dados mockados para demonstração
  const entradasSemana = 4600;
  const variacaoSemana = 12;

  const entradas = [
    { id: 1, data: '2024-01-15', valor: 850, descricao: 'Vendas iFood', categoria: 'delivery', formaPagamento: 'app' },
    { id: 2, data: '2024-01-14', valor: 1200, descricao: 'Evento Ouro Preto', categoria: 'eventos', formaPagamento: 'pix' },
    { id: 3, data: '2024-01-13', valor: 650, descricao: 'Vendas balcão', categoria: 'venda', formaPagamento: 'dinheiro' },
    { id: 4, data: '2024-01-12', valor: 920, descricao: 'Delivery Rappi', categoria: 'delivery', formaPagamento: 'app' },
    { id: 5, data: '2024-01-11', valor: 980, descricao: 'Vendas cartão', categoria: 'venda', formaPagamento: 'cartao' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Entrada registrada com sucesso!');
    setFormData({
      data: new Date().toISOString().split('T')[0],
      valor: '',
      descricao: '',
      categoria: 'venda',
      formaPagamento: 'pix',
      tag: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Registro de Entradas
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Registre toda entrada de dinheiro
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Resumo Semanal */}
          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-100 mb-1">Entradas desta semana</p>
                  <p className="text-3xl font-bold">{formatarMoeda(entradasSemana)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-100 mb-1">Variação</p>
                  <p className="text-2xl font-bold">+{variacaoSemana}%</p>
                  <p className="text-xs text-green-100">vs semana passada</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Formulário de Registro */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5" />
                Nova Entrada
              </CardTitle>
              <CardDescription>
                Registre uma nova entrada de dinheiro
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
                      Valor Recebido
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
                    placeholder="Ex: vendas do iFood, evento Ouro Preto"
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Categoria */}
                  <div className="space-y-2">
                    <Label htmlFor="categoria">Categoria</Label>
                    <select
                      id="categoria"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      value={formData.categoria}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    >
                      <option value="venda">Venda</option>
                      <option value="delivery">Delivery</option>
                      <option value="eventos">Eventos</option>
                      <option value="outros">Outros</option>
                    </select>
                  </div>

                  {/* Forma de Pagamento */}
                  <div className="space-y-2">
                    <Label htmlFor="formaPagamento" className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Forma de Pagamento
                    </Label>
                    <select
                      id="formaPagamento"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      value={formData.formaPagamento}
                      onChange={(e) => setFormData({ ...formData, formaPagamento: e.target.value })}
                    >
                      <option value="dinheiro">Dinheiro</option>
                      <option value="pix">Pix</option>
                      <option value="cartao">Cartão</option>
                      <option value="app">App (iFood/Rappi)</option>
                    </select>
                  </div>

                  {/* Tag */}
                  <div className="space-y-2">
                    <Label htmlFor="tag" className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Tag (opcional)
                    </Label>
                    <Input
                      id="tag"
                      placeholder="Ex: promoção, combo"
                      value={formData.tag}
                      onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Registrar Entrada
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Histórico de Entradas */}
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Entradas</CardTitle>
              <CardDescription>
                Últimas entradas registradas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {entradas.map((entrada) => (
                  <div
                    key={entrada.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {entrada.descricao}
                      </p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                        <span>{new Date(entrada.data).toLocaleDateString('pt-BR')}</span>
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded">
                          {entrada.categoria}
                        </span>
                        <span>{entrada.formaPagamento}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600 dark:text-green-400">
                        {formatarMoeda(entrada.valor)}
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
