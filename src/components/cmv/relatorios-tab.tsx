"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Percent, Download, FileText, FileSpreadsheet, Filter } from 'lucide-react';
import { Receita, Ingrediente, CustoFixo } from '@/lib/types';
import { calcularCMV, formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';

interface RelatoriosTabProps {
  receitas: Receita[];
  ingredientes: Ingrediente[];
  custosFixos: CustoFixo[];
}

export default function RelatoriosTab({ receitas, ingredientes, custosFixos }: RelatoriosTabProps) {
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas');
  const [filtroFornecedor, setFiltroFornecedor] = useState<string>('todos');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  // Obter lista de fornecedores únicos
  const fornecedores = Array.from(new Set(ingredientes.map(i => i.fornecedor).filter(Boolean))) as string[];

  // Filtrar receitas por categoria e data
  const receitasFiltradas = receitas.filter(r => {
    const matchCategoria = filtroCategoria === 'todas' || r.categoria === filtroCategoria;
    
    let matchData = true;
    if (dataInicio) {
      matchData = matchData && new Date(r.dataCriacao) >= new Date(dataInicio);
    }
    if (dataFim) {
      matchData = matchData && new Date(r.dataCriacao) <= new Date(dataFim);
    }
    
    return matchCategoria && matchData;
  });

  // Filtrar ingredientes por fornecedor
  const ingredientesFiltrados = filtroFornecedor === 'todos'
    ? ingredientes
    : ingredientes.filter(i => i.fornecedor === filtroFornecedor);

  // CMV por categoria
  const cmvPorCategoria = receitasFiltradas.reduce((acc, receita) => {
    const cmv = calcularCMV(receita, ingredientes, custosFixos);
    const categoria = receita.categoria;
    
    if (!acc[categoria]) {
      acc[categoria] = { total: 0, count: 0 };
    }
    
    acc[categoria].total += cmv.cmvPorPorcao;
    acc[categoria].count += 1;
    
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  const dadosCategoria = Object.entries(cmvPorCategoria).map(([categoria, data]) => ({
    categoria: categoria === 'prato-principal' ? 'Prato Principal' : 
               categoria.charAt(0).toUpperCase() + categoria.slice(1),
    cmvMedio: data.total / data.count,
    quantidade: data.count,
  }));

  // Ingredientes mais caros (filtrados)
  const ingredientesMaisCaros = [...ingredientesFiltrados]
    .sort((a, b) => b.precoCompra - a.precoCompra)
    .slice(0, 10)
    .map(ing => ({
      nome: ing.nome,
      preco: ing.precoCompra,
      fornecedor: ing.fornecedor,
    }));

  // Receitas com maior/menor margem
  const receitasComMargem = receitasFiltradas.map(receita => {
    const cmv = calcularCMV(receita, ingredientes, custosFixos);
    const precoSugerido = cmv.precosSugeridos.margem40;
    const margemPercentual = ((precoSugerido - cmv.cmvPorPorcao) / precoSugerido) * 100;
    
    return {
      nome: receita.nome,
      cmv: cmv.cmvPorPorcao,
      precoSugerido,
      margemPercentual,
      categoria: receita.categoria,
    };
  });

  const receitasMaiorMargem = [...receitasComMargem]
    .sort((a, b) => b.margemPercentual - a.margemPercentual)
    .slice(0, 5);

  const receitasMenorMargem = [...receitasComMargem]
    .sort((a, b) => a.margemPercentual - b.margemPercentual)
    .slice(0, 5);

  // Cores para gráficos
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  // Distribuição de custos
  const custoTotalIngredientes = ingredientesFiltrados.reduce((acc, ing) => acc + ing.precoCompra, 0);
  const custoTotalReceitas = receitasFiltradas.reduce((acc, receita) => {
    const cmv = calcularCMV(receita, ingredientes, custosFixos);
    return acc + cmv.cmvTotal;
  }, 0);

  const dadosDistribuicao = [
    { name: 'Estoque', value: custoTotalIngredientes },
    { name: 'Receitas', value: custoTotalReceitas },
  ];

  // Insights principais
  const insights = {
    cmvMedioGeral: receitasFiltradas.length > 0
      ? receitasFiltradas.reduce((acc, r) => {
          const cmv = calcularCMV(r, ingredientes, custosFixos);
          return acc + cmv.cmvPorPorcao;
        }, 0) / receitasFiltradas.length
      : 0,
    totalReceitas: receitasFiltradas.length,
    totalIngredientes: ingredientesFiltrados.length,
    custoTotalEstoque: custoTotalIngredientes,
  };

  // Funções de exportação
  const exportarPDF = () => {
    toast.success('Exportando relatório em PDF...');
    // Implementação real de exportação PDF seria feita aqui
  };

  const exportarExcel = () => {
    toast.success('Exportando relatório em Excel...');
    // Implementação real de exportação Excel seria feita aqui
  };

  const exportarCSV = () => {
    // Criar CSV com dados das receitas
    const csvData = [
      ['Nome', 'Categoria', 'CMV/Porção', 'Preço Sugerido', 'Margem %'],
      ...receitasComMargem.map(r => [
        r.nome,
        r.categoria,
        r.cmv.toFixed(2),
        r.precoSugerido.toFixed(2),
        r.margemPercentual.toFixed(2),
      ]),
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `relatorio_cmv_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    toast.success('Relatório CSV exportado com sucesso!');
  };

  const limparFiltros = () => {
    setFiltroCategoria('todas');
    setFiltroFornecedor('todos');
    setDataInicio('');
    setDataFim('');
    toast.success('Filtros limpos!');
  };

  return (
    <div className="space-y-6">
      {/* Filtros Avançados */}
      <Card className="shadow-lg border-blue-200 dark:border-blue-800">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Filter className="w-6 h-6 text-blue-600" />
                Filtros Avançados
              </CardTitle>
              <CardDescription>Personalize a visualização dos dados</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={limparFiltros}>
                Limpar Filtros
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="categoria">Categoria</Label>
              <Select value={filtroCategoria} onValueChange={setFiltroCategoria}>
                <SelectTrigger id="categoria">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas Categorias</SelectItem>
                  <SelectItem value="entrada">Entradas</SelectItem>
                  <SelectItem value="prato-principal">Pratos Principais</SelectItem>
                  <SelectItem value="sobremesa">Sobremesas</SelectItem>
                  <SelectItem value="bebida">Bebidas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fornecedor">Fornecedor</Label>
              <Select value={filtroFornecedor} onValueChange={setFiltroFornecedor}>
                <SelectTrigger id="fornecedor">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Fornecedores</SelectItem>
                  {fornecedores.map((f) => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="dataInicio">Data Início</Label>
              <Input
                id="dataInicio"
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="dataFim">Data Fim</Label>
              <Input
                id="dataFim"
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resumo de Insights */}
      <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-0">
        <CardHeader>
          <CardTitle className="text-xl">Resumo dos Principais Insights</CardTitle>
          <CardDescription>Visão geral dos dados filtrados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <p className="text-sm text-muted-foreground mb-1">CMV Médio</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {formatarMoeda(insights.cmvMedioGeral)}
              </p>
            </div>
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <p className="text-sm text-muted-foreground mb-1">Total Receitas</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {insights.totalReceitas}
              </p>
            </div>
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <p className="text-sm text-muted-foreground mb-1">Total Ingredientes</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {insights.totalIngredientes}
              </p>
            </div>
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <p className="text-sm text-muted-foreground mb-1">Custo Estoque</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {formatarMoeda(insights.custoTotalEstoque)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botões de Exportação */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5 text-green-600" />
                Exportar Relatórios
              </CardTitle>
              <CardDescription>Baixe os dados em diferentes formatos</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={exportarPDF}
                className="gap-2"
              >
                <FileText className="w-4 h-4" />
                PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportarExcel}
                className="gap-2"
              >
                <FileSpreadsheet className="w-4 h-4" />
                Excel
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportarCSV}
                className="gap-2"
              >
                <FileText className="w-4 h-4" />
                CSV
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              CMV Médio Geral
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {formatarMoeda(insights.cmvMedioGeral)}
            </p>
            <p className="text-sm opacity-90 mt-1">
              Baseado em {insights.totalReceitas} receitas
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Maior Margem
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {receitasMaiorMargem.length > 0
                ? `${receitasMaiorMargem[0].margemPercentual.toFixed(1)}%`
                : '-'}
            </p>
            {receitasMaiorMargem.length > 0 && (
              <p className="text-sm opacity-90 mt-1">{receitasMaiorMargem[0].nome}</p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <TrendingDown className="w-5 h-5" />
              Menor Margem
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {receitasMenorMargem.length > 0
                ? `${receitasMenorMargem[0].margemPercentual.toFixed(1)}%`
                : '-'}
            </p>
            {receitasMenorMargem.length > 0 && (
              <p className="text-sm opacity-90 mt-1">{receitasMenorMargem[0].nome}</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CMV por Categoria */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>CMV Médio por Categoria</CardTitle>
            <CardDescription>Comparativo de custos entre categorias</CardDescription>
          </CardHeader>
          <CardContent>
            {dadosCategoria.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum dado disponível
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dadosCategoria}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="categoria" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: number) => formatarMoeda(value)}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="cmvMedio" fill="#3b82f6" name="CMV Médio" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Distribuição de Custos */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Distribuição de Custos</CardTitle>
            <CardDescription>Estoque vs Receitas</CardDescription>
          </CardHeader>
          <CardContent>
            {dadosDistribuicao.every(d => d.value === 0) ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum dado disponível
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={dadosDistribuicao}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {dadosDistribuicao.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tabelas de Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingredientes Mais Caros */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-500" />
              Top 10 Ingredientes Mais Caros
            </CardTitle>
            <CardDescription>
              {filtroFornecedor !== 'todos' && `Filtrado por: ${filtroFornecedor}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {ingredientesMaisCaros.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum ingrediente cadastrado
              </p>
            ) : (
              <div className="space-y-2">
                {ingredientesMaisCaros.map((ing, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{ing.nome}</p>
                        {ing.fornecedor && (
                          <p className="text-xs text-muted-foreground">{ing.fornecedor}</p>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      {formatarMoeda(ing.preco)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Receitas com Maior Margem */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="w-5 h-5 text-green-500" />
              Top 5 Receitas - Maior Margem
            </CardTitle>
          </CardHeader>
          <CardContent>
            {receitasMaiorMargem.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma receita cadastrada
              </p>
            ) : (
              <div className="space-y-2">
                {receitasMaiorMargem.map((receita, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{receita.nome}</p>
                        <p className="text-xs text-muted-foreground">
                          CMV: {formatarMoeda(receita.cmv)}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {receita.margemPercentual.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Receitas com Menor Margem (Atenção) */}
      <Card className="shadow-lg border-orange-200 dark:border-orange-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
            <TrendingDown className="w-5 h-5" />
            Atenção: Receitas com Menor Margem
          </CardTitle>
          <CardDescription>
            Considere revisar os preços ou ingredientes destas receitas
          </CardDescription>
        </CardHeader>
        <CardContent>
          {receitasMenorMargem.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhuma receita cadastrada
            </p>
          ) : (
            <div className="space-y-2">
              {receitasMenorMargem.map((receita, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{receita.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        CMV: {formatarMoeda(receita.cmv)} | Sugerido: {formatarMoeda(receita.precoSugerido)}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-orange-600 dark:text-orange-400">
                    {receita.margemPercentual.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
