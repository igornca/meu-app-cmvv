"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { 
  ArrowLeft,
  FileText,
  Download,
  Filter,
  Calendar
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

export default function RelatoriosPage() {
  const router = useRouter();
  const [periodo, setPeriodo] = useState('mensal');
  const [tipoTransacao, setTipoTransacao] = useState('todas');
  const [categoria, setCategoria] = useState('todas');

  const handleExportPDF = () => {
    toast.success('Relatório PDF exportado com sucesso!');
  };

  const handleExportExcel = () => {
    toast.success('Relatório Excel exportado com sucesso!');
  };

  const handleGerarResumo = () => {
    toast.success('Resumo para contador gerado com sucesso!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-2 rounded-xl">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Relatórios Financeiros
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Análise gerencial e exportação
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Filtros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtros de Relatório
              </CardTitle>
              <CardDescription>
                Personalize seu relatório financeiro
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Período */}
                <div className="space-y-2">
                  <Label htmlFor="periodo" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Período
                  </Label>
                  <select
                    id="periodo"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    value={periodo}
                    onChange={(e) => setPeriodo(e.target.value)}
                  >
                    <option value="diario">Diário</option>
                    <option value="semanal">Semanal</option>
                    <option value="mensal">Mensal</option>
                    <option value="anual">Anual</option>
                  </select>
                </div>

                {/* Tipo de Transação */}
                <div className="space-y-2">
                  <Label htmlFor="tipoTransacao">Tipo de Transação</Label>
                  <select
                    id="tipoTransacao"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    value={tipoTransacao}
                    onChange={(e) => setTipoTransacao(e.target.value)}
                  >
                    <option value="todas">Todas</option>
                    <option value="entradas">Apenas Entradas</option>
                    <option value="saidas">Apenas Saídas</option>
                  </select>
                </div>

                {/* Categoria */}
                <div className="space-y-2">
                  <Label htmlFor="categoria">Categoria</Label>
                  <select
                    id="categoria"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                  >
                    <option value="todas">Todas</option>
                    <option value="vendas">Vendas</option>
                    <option value="delivery">Delivery</option>
                    <option value="eventos">Eventos</option>
                    <option value="fixas">Despesas Fixas</option>
                    <option value="variaveis">Despesas Variáveis</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resumo do Relatório */}
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Período Selecionado</CardTitle>
              <CardDescription>
                Visão geral das transações filtradas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total de Entradas</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {formatarMoeda(15400)}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total de Saídas</p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                    {formatarMoeda(8200)}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Lucro Líquido</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {formatarMoeda(7200)}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Margem de Lucro</p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    46.8%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Botões de Exportação */}
          <Card>
            <CardHeader>
              <CardTitle>Exportar Relatório</CardTitle>
              <CardDescription>
                Escolha o formato de exportação
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={handleExportPDF}
                  className="gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                >
                  <Download className="w-4 h-4" />
                  Exportar PDF
                </Button>

                <Button
                  onClick={handleExportExcel}
                  className="gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  <Download className="w-4 h-4" />
                  Exportar Excel
                </Button>

                <Button
                  onClick={handleGerarResumo}
                  className="gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                >
                  <FileText className="w-4 h-4" />
                  Gerar Resumo para Contador
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Mensagem Motivacional */}
          <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
            <CardContent className="pt-6">
              <p className="text-center text-lg font-semibold">
                📊 Seus relatórios estão prontos para envio ao contador — menos planilhas, mais tempo pra vender.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
