"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ChefHat, TrendingUp, DollarSign } from 'lucide-react';
import { formatarMoeda } from '@/lib/cmv-calculator';
import { Ingrediente, Receita } from '@/lib/types';

interface DashboardTabProps {
  totalIngredientes: number;
  totalReceitas: number;
  custoTotalEstoque: number;
  cmvMedio: number;
  ingredientes: Ingrediente[];
  receitas: Receita[];
}

export default function DashboardTab({
  totalIngredientes,
  totalReceitas,
  custoTotalEstoque,
  cmvMedio,
  ingredientes,
  receitas,
}: DashboardTabProps) {
  // Ingredientes mais caros
  const ingredientesMaisCaros = [...ingredientes]
    .sort((a, b) => b.precoCompra - a.precoCompra)
    .slice(0, 5);

  // Receitas recentes
  const receitasRecentes = [...receitas]
    .sort((a, b) => new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">Ingredientes</CardTitle>
              <Package className="w-8 h-8 opacity-80" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalIngredientes}</div>
            <p className="text-sm opacity-90 mt-1">cadastrados</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">Receitas</CardTitle>
              <ChefHat className="w-8 h-8 opacity-80" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalReceitas}</div>
            <p className="text-sm opacity-90 mt-1">cadastradas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">Estoque Total</CardTitle>
              <DollarSign className="w-8 h-8 opacity-80" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatarMoeda(custoTotalEstoque)}</div>
            <p className="text-sm opacity-90 mt-1">em ingredientes</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">CMV Médio</CardTitle>
              <TrendingUp className="w-8 h-8 opacity-80" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatarMoeda(cmvMedio)}</div>
            <p className="text-sm opacity-90 mt-1">por porção</p>
          </CardContent>
        </Card>
      </div>

      {/* Seção de Informações */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingredientes Mais Caros */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-blue-500" />
              Ingredientes Mais Caros
            </CardTitle>
            <CardDescription>Top 5 ingredientes por preço de compra</CardDescription>
          </CardHeader>
          <CardContent>
            {ingredientesMaisCaros.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhum ingrediente cadastrado ainda
              </p>
            ) : (
              <div className="space-y-3">
                {ingredientesMaisCaros.map((ing, index) => (
                  <div
                    key={ing.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{ing.nome}</p>
                        <p className="text-xs text-muted-foreground">
                          {ing.quantidadeComprada} {ing.unidadeMedida}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600 dark:text-blue-400">
                        {formatarMoeda(ing.precoCompra)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatarMoeda(ing.precoCompra / ing.quantidadeComprada)}/{ing.unidadeMedida}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Receitas Recentes */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-green-500" />
              Receitas Recentes
            </CardTitle>
            <CardDescription>Últimas receitas cadastradas</CardDescription>
          </CardHeader>
          <CardContent>
            {receitasRecentes.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhuma receita cadastrada ainda
              </p>
            ) : (
              <div className="space-y-3">
                {receitasRecentes.map((receita) => (
                  <div
                    key={receita.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-sm">{receita.nome}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full">
                          {receita.categoria}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {receita.rendimento} porções
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(receita.dataCriacao).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dica de Uso */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950 border-cyan-200 dark:border-cyan-800">
        <CardHeader>
          <CardTitle className="text-lg">💡 Dica Profissional</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Mantenha seus ingredientes sempre atualizados com os preços mais recentes. 
            Um CMV preciso é essencial para uma precificação competitiva e lucrativa. 
            Recomendamos revisar os preços semanalmente e ajustar suas receitas conforme necessário.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
