"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Package, 
  ChefHat, 
  BarChart3, 
  Calculator,
  Download,
  Upload,
  Moon,
  Sun,
  Settings,
  Zap,
  User,
  HelpCircle,
  Bell,
  Building2,
  HeadphonesIcon,
  Layers,
  DollarSign,
  Users,
  Store,
  GraduationCap,
  Megaphone,
  TrendingUp,
  Activity,
  Crown
} from 'lucide-react';
import { getIngredientes, getReceitas, getCustosFixos, exportarDados, importarDados, getNotificacoes } from '@/lib/storage';
import { Ingrediente, Receita, CustoFixo } from '@/lib/types';
import { calcularCMV, formatarMoeda } from '@/lib/cmv-calculator';
import { toast } from 'sonner';
import Link from 'next/link';
import { initializeSeedData } from '@/lib/subscription-storage';
import { hasActiveSubscription } from '@/lib/subscription';

import DashboardTab from '@/components/cmv/dashboard-tab';
import IngredientesTab from '@/components/cmv/ingredientes-tab';
import ReceitasTab from '@/components/cmv/receitas-tab';
import RelatoriosTab from '@/components/cmv/relatorios-tab';
import CalculadoraRapida from '@/components/cmv/calculadora-rapida';
import ConfiguracoesTab from '@/components/cmv/configuracoes-tab';
import CustosFixosTab from '@/components/cmv/custos-fixos-tab';
import Image from 'next/image';

export default function CMVApp() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [receitas, setReceitas] = useState<Receita[]>([]);
  const [custosFixos, setCustosFixos] = useState<CustoFixo[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [notificacoesNaoLidas, setNotificacoesNaoLidas] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar assinatura PRIMEIRO
    const checkSubscription = () => {
      if (!hasActiveSubscription()) {
        router.push('/welcome');
        return false;
      }
      return true;
    };

    if (!checkSubscription()) {
      return;
    }

    // Inicializar dados de exemplo de assinaturas (apenas uma vez)
    const seedsInitialized = localStorage.getItem('subscription_seeds_initialized');
    if (!seedsInitialized) {
      initializeSeedData();
      localStorage.setItem('subscription_seeds_initialized', 'true');
    }

    // Carregar dados do localStorage
    setIngredientes(getIngredientes());
    setReceitas(getReceitas());
    setCustosFixos(getCustosFixos());

    // Contar notificações não lidas
    const notificacoes = getNotificacoes();
    setNotificacoesNaoLidas(notificacoes.filter(n => !n.lida).length);

    // Verificar preferência de tema
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }

    setIsLoading(false);
  }, [router]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleDarkModeChange = (enabled: boolean) => {
    setDarkMode(enabled);
    localStorage.setItem('darkMode', String(enabled));
    if (enabled) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleExportar = () => {
    exportarDados();
    toast.success('Dados exportados com sucesso!');
  };

  const handleImportar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importarDados(file);
      setIngredientes(getIngredientes());
      setReceitas(getReceitas());
      setCustosFixos(getCustosFixos());
      toast.success('Dados importados com sucesso!');
    } catch (error) {
      toast.error('Erro ao importar dados');
    }
  };

  // Calcular estatísticas do dashboard
  const totalIngredientes = ingredientes.length;
  const totalReceitas = receitas.length;
  
  const custoTotalEstoque = ingredientes.reduce((acc, ing) => 
    acc + ing.precoCompra, 0
  );

  const cmvMedio = receitas.length > 0
    ? receitas.reduce((acc, receita) => {
        const cmv = calcularCMV(receita, ingredientes, custosFixos);
        return acc + cmv.cmvPorPorcao;
      }, 0) / receitas.length
    : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A2E36] via-[#1A1A1A] to-[#0A2E36] flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/300ccad9-40d2-4e7c-802a-48849acea51a.png" 
                alt="GastroHub Logo" 
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  GastroHub
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  gestão, aprendizado e network em um só lugar
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link href="/suporte">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <HeadphonesIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Suporte</span>
                </Button>
              </Link>

              <Link href="/notificacoes">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 relative"
                >
                  <Bell className="w-4 h-4" />
                  {notificacoesNaoLidas > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notificacoesNaoLidas}
                    </span>
                  )}
                  <span className="hidden sm:inline">Notificações</span>
                </Button>
              </Link>

              <Link href="/fornecedores">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <Building2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Fornecedores</span>
                </Button>
              </Link>

              <Link href="/faq">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">FAQ</span>
                </Button>
              </Link>

              <Link href="/assinatura">
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white shadow-lg shadow-emerald-500/50"
                >
                  <Crown className="w-4 h-4" />
                  <span className="hidden sm:inline font-semibold">Ver Planos</span>
                </Button>
              </Link>

              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/auth')}
                className="gap-2"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Conta</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className="gap-2"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportar}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Exportar</span>
              </Button>

              <label>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  asChild
                >
                  <span>
                    <Upload className="w-4 h-4" />
                    <span className="hidden sm:inline">Importar</span>
                  </span>
                </Button>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportar}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 lg:w-auto lg:inline-grid bg-white dark:bg-gray-800 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="dashboard" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="ingredientes" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Ingredientes</span>
            </TabsTrigger>
            <TabsTrigger value="receitas" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
              <ChefHat className="w-4 h-4" />
              <span className="hidden sm:inline">Receitas</span>
            </TabsTrigger>
            <TabsTrigger value="custos-fixos" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Custos Fixos</span>
            </TabsTrigger>
            <TabsTrigger value="relatorios" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Relatórios</span>
            </TabsTrigger>
            <TabsTrigger value="calculadora" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-cyan-600 data-[state=active]:text-white">
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Calculadora</span>
            </TabsTrigger>
            <TabsTrigger value="configuracoes" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-pink-600 data-[state=active]:text-white">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Configurações</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <DashboardTab
              totalIngredientes={totalIngredientes}
              totalReceitas={totalReceitas}
              custoTotalEstoque={custoTotalEstoque}
              cmvMedio={cmvMedio}
              ingredientes={ingredientes}
              receitas={receitas}
            />

            {/* Card Único de Acesso Rápido - Funcionalidades Premium */}
            <Card className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 text-white">
              <CardHeader>
                <CardTitle className="text-white text-2xl">
                  🚀 Funcionalidades Premium
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Ferramentas avançadas para otimizar seu negócio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Montagem Visual */}
                  <div 
                    onClick={() => router.push('/montagem-visual')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Layers className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Montagem Visual</h3>
                        <p className="text-sm text-purple-100">
                          Monte pratos visualmente e veja custos em tempo real
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Relatórios Avançados */}
                  <div 
                    onClick={() => router.push('/relatorios-avancados')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <BarChart3 className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Relatórios Avançados</h3>
                        <p className="text-sm text-purple-100">
                          Análises detalhadas e exportação de dados
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Precificação Inteligente */}
                  <div 
                    onClick={() => router.push('/precificacao-inteligente')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <DollarSign className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Precificação IA</h3>
                        <p className="text-sm text-purple-100">
                          Sugestões inteligentes baseadas em mercado
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Indicadores Financeiros */}
                  <div 
                    onClick={() => router.push('/indicadores-financeiros')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Activity className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Indicadores Financeiros</h3>
                        <p className="text-sm text-purple-100">
                          DRE, Fluxo de Caixa, Margens e muito mais
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nova Seção: Plataforma Completa */}
            <Card className="bg-gradient-to-br from-blue-500 via-green-500 to-cyan-500 text-white">
              <CardHeader>
                <CardTitle className="text-white text-2xl">
                  🌟 Plataforma Completa
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Comunidade + Marketplace + Educação + Anúncios
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Comunidade */}
                  <div 
                    onClick={() => router.push('/comunidade-hub')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Users className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Comunidade</h3>
                        <p className="text-sm text-blue-100">
                          Feed social, grupos, ranking e mensagens
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Marketplace */}
                  <div 
                    onClick={() => router.push('/marketplace-hub')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Store className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Marketplace</h3>
                        <p className="text-sm text-blue-100">
                          Equipamentos, insumos e serviços B2B
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Educação */}
                  <div 
                    onClick={() => router.push('/educacao-hub')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <GraduationCap className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Educação</h3>
                        <p className="text-sm text-blue-100">
                          Cursos, trilhas e certificados profissionais
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Anúncios */}
                  <div 
                    onClick={() => router.push('/anuncios-hub')}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Megaphone className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Anúncios</h3>
                        <p className="text-sm text-blue-100">
                          Promova produtos e serviços internamente
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ingredientes">
            <IngredientesTab
              ingredientes={ingredientes}
              setIngredientes={setIngredientes}
            />
          </TabsContent>

          <TabsContent value="receitas">
            <ReceitasTab
              receitas={receitas}
              setReceitas={setReceitas}
              ingredientes={ingredientes}
              custosFixos={custosFixos}
            />
          </TabsContent>

          <TabsContent value="custos-fixos">
            <CustosFixosTab />
          </TabsContent>

          <TabsContent value="relatorios">
            <RelatoriosTab
              receitas={receitas}
              ingredientes={ingredientes}
              custosFixos={custosFixos}
            />
          </TabsContent>

          <TabsContent value="calculadora">
            <CalculadoraRapida ingredientes={ingredientes} />
          </TabsContent>

          <TabsContent value="configuracoes">
            <ConfiguracoesTab onDarkModeChange={handleDarkModeChange} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
