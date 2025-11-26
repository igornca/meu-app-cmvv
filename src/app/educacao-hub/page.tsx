"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Play,
  TrendingUp,
  Clock,
  ArrowLeft,
  Sparkles,
  Target,
  CheckCircle,
  Search,
  Star,
  Users,
  BarChart3
} from 'lucide-react';
import { getCursos, getTrilhas, getMatriculas, getUsuarioAtual, inicializarDadosPlataforma } from '@/lib/platform-storage';
import { Curso, Trilha, Matricula } from '@/lib/platform-types';

export default function EducacaoHub() {
  const router = useRouter();
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [trilhas, setTrilhas] = useState<Trilha[]>([]);
  const [matriculas, setMatriculas] = useState<Matricula[]>([]);
  const [usuario, setUsuario] = useState(getUsuarioAtual());
  const [busca, setBusca] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todos');

  useEffect(() => {
    inicializarDadosPlataforma();
    setCursos(getCursos());
    setTrilhas(getTrilhas());
    setMatriculas(getMatriculas());
  }, []);

  const cursosGratuitos = cursos.filter(c => !c.premium);
  const cursosPremium = cursos.filter(c => c.premium);
  const minhasMatriculas = matriculas.filter(m => m.usuarioId === usuario.id);

  const categorias = ['Todos', 'CMV', 'Gestão', 'Impostos', 'Estoque', 'Marketing', 'Higiene'];

  const estatisticas = {
    totalCursos: cursos.length,
    cursosGratuitos: cursosGratuitos.length,
    cursosPremium: cursosPremium.length,
    minhasMatriculas: minhasMatriculas.length,
    certificadosEmitidos: minhasMatriculas.filter(m => m.certificadoId).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header - Estilo Udemy */}
      <header className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg shadow-md">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900 dark:text-white">Academia de Gastronomia</h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Cursos profissionais</p>
                </div>
              </div>
            </div>

            {/* Barra de Busca - Estilo Udemy */}
            <div className="flex-1 w-full md:max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Buscar cursos de CMV, gestão, impostos..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                onClick={() => router.push('/educacao/certificados')}
              >
                <Award className="w-4 h-4" />
                <span className="hidden sm:inline">Certificados</span>
              </Button>
              {usuario.plano === 'free' && (
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg shadow-md"
                  onClick={() => router.push('/upgrade')}
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="hidden sm:inline">Premium</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Cursos</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.totalCursos}</p>
                </div>
                <BookOpen className="w-7 h-7 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Matrículas</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.minhasMatriculas}</p>
                </div>
                <Play className="w-7 h-7 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Certificados</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{estatisticas.certificadosEmitidos}</p>
                </div>
                <Award className="w-7 h-7 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Trilhas</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{trilhas.length}</p>
                </div>
                <Target className="w-7 h-7 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categorias - Estilo Udemy */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categorias.map((cat) => (
              <Button
                key={cat}
                variant={categoriaFiltro === cat.toLowerCase() ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategoriaFiltro(cat.toLowerCase())}
                className={`rounded-lg px-4 whitespace-nowrap transition-all ${
                  categoriaFiltro === cat.toLowerCase()
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Grid de Cursos - Estilo Udemy */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Cursos em Destaque
            </h2>
            <Button variant="ghost" size="sm" className="gap-2 text-gray-600 dark:text-gray-400">
              <TrendingUp className="w-4 h-4" />
              Ver todos
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {cursos.slice(0, 8).map((curso) => (
              <Card 
                key={curso.id}
                className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer group overflow-hidden"
                onClick={() => router.push(`/educacao/curso/${curso.id}`)}
              >
                {/* Thumbnail do Curso - Horizontal */}
                <div className="relative h-40 bg-gradient-to-br from-blue-500 to-blue-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white/80 group-hover:scale-110 transition-transform" />
                  </div>
                  {curso.premium && (
                    <Badge className="absolute top-2 left-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                  <Badge className="absolute top-2 right-2 bg-white/90 text-gray-900 border-0 text-xs font-semibold">
                    {curso.nivel}
                  </Badge>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">
                        {curso.titulo}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                        {curso.descricao}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold text-gray-900 dark:text-white">4.8</span>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">(1.2k avaliações)</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{curso.cargaHoraria}h</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        <span>{curso.totalAulas} aulas</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>2.3k</span>
                      </div>
                    </div>

                    {/* Barra de Progresso (se matriculado) */}
                    {minhasMatriculas.some(m => m.cursoId === curso.id) && (
                      <div className="space-y-1">
                        <Progress value={45} className="h-1.5" />
                        <p className="text-xs text-gray-500 dark:text-gray-400">45% concluído</p>
                      </div>
                    )}

                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      {curso.premium ? (
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 line-through">R$ 197,00</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">R$ 97,00</p>
                          </div>
                          <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-0">
                            50% OFF
                          </Badge>
                        </div>
                      ) : (
                        <p className="text-lg font-bold text-green-600 dark:text-green-400">Gratuito</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trilhas de Aprendizado */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Trilhas de Aprendizado
            </h2>
            <Button variant="ghost" size="sm" className="gap-2 text-gray-600 dark:text-gray-400">
              Ver todas
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trilhas.slice(0, 3).map((trilha) => (
              <Card 
                key={trilha.id}
                className="bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => router.push(`/educacao/trilha/${trilha.id}`)}
              >
                <CardContent className="p-5">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {trilha.titulo}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                          {trilha.descricao}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        <span>{trilha.cursosIds.length} cursos</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>12h total</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Progress value={0} className="flex-1 h-1.5" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">0%</span>
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg"
                    >
                      Iniciar Trilha
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Banner Premium (se usuário for free) */}
        {usuario.plano === 'free' && (
          <Card className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 border-0 rounded-xl shadow-lg overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-white flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-6 h-6" />
                    <h3 className="text-2xl font-bold">
                      Acesso Total aos Cursos Premium
                    </h3>
                  </div>
                  <p className="text-purple-100 mb-4 text-sm">
                    Desbloqueie todos os cursos, trilhas e certificados profissionais!
                  </p>
                  <ul className="space-y-2 text-sm text-purple-100">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Acesso ilimitado a todos os cursos
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Certificados profissionais
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Trilhas completas de aprendizado
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Materiais complementares e suporte prioritário
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="text-white text-center">
                    <p className="text-sm text-purple-100">A partir de</p>
                    <p className="text-4xl font-bold">R$ 49</p>
                    <p className="text-sm text-purple-100">/mês</p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 rounded-lg shadow-lg"
                    onClick={() => router.push('/upgrade')}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Fazer Upgrade
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
