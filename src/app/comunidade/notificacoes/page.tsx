"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ArrowLeft, 
  Bell,
  MessageCircle,
  Heart,
  Users,
  TrendingUp,
  Award,
  Settings,
  Mail,
  Smartphone,
  Volume2
} from 'lucide-react';
import { toast } from 'sonner';

export default function NotificacoesComunidadePage() {
  const router = useRouter();
  
  // Estados das notificações
  const [notificacoes, setNotificacoes] = useState({
    novosComentarios: true,
    curtidas: true,
    novosSeguidor: true,
    mencoes: true,
    postsTendencia: false,
    conquistasDesbloqueadas: true,
    rankingAtualizado: true,
    respostasComentarios: true
  });

  const [canais, setCanais] = useState({
    push: true,
    email: true,
    sms: false
  });

  const [frequencia, setFrequencia] = useState('imediato');
  const [horarioSilencioso, setHorarioSilencioso] = useState(false);
  const [horarioInicio, setHorarioInicio] = useState('22:00');
  const [horarioFim, setHorarioFim] = useState('08:00');

  const handleToggleNotificacao = (key: keyof typeof notificacoes) => {
    setNotificacoes({ ...notificacoes, [key]: !notificacoes[key] });
    toast.success('Configuração atualizada');
  };

  const handleToggleCanal = (key: keyof typeof canais) => {
    setCanais({ ...canais, [key]: !canais[key] });
    toast.success('Canal atualizado');
  };

  const handleSalvar = () => {
    toast.success('Configurações salvas com sucesso!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/comunidade')}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Configurações de Notificações
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Personalize como você recebe atualizações da comunidade
                </p>
              </div>
            </div>

            <Button
              onClick={handleSalvar}
              className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Settings className="w-4 h-4" />
              Salvar Configurações
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Tipos de Notificações */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-purple-500" />
                Tipos de Notificações
              </CardTitle>
              <CardDescription>
                Escolha quais atividades você deseja ser notificado
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Novos Comentários */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-blue-500" />
                  <div>
                    <Label className="font-semibold">Novos Comentários</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando alguém comenta em seus posts
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.novosComentarios}
                  onCheckedChange={() => handleToggleNotificacao('novosComentarios')}
                />
              </div>

              {/* Curtidas */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-red-500" />
                  <div>
                    <Label className="font-semibold">Curtidas</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando alguém curte seus posts ou comentários
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.curtidas}
                  onCheckedChange={() => handleToggleNotificacao('curtidas')}
                />
              </div>

              {/* Novos Seguidores */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-green-500" />
                  <div>
                    <Label className="font-semibold">Novos Seguidores</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando alguém começa a seguir você
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.novosSeguidor}
                  onCheckedChange={() => handleToggleNotificacao('novosSeguidor')}
                />
              </div>

              {/* Menções */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-purple-500" />
                  <div>
                    <Label className="font-semibold">Menções</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando alguém menciona você em um post
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.mencoes}
                  onCheckedChange={() => handleToggleNotificacao('mencoes')}
                />
              </div>

              {/* Posts em Tendência */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  <div>
                    <Label className="font-semibold">Posts em Tendência</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Resumo diário dos posts mais populares
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.postsTendencia}
                  onCheckedChange={() => handleToggleNotificacao('postsTendencia')}
                />
              </div>

              {/* Conquistas Desbloqueadas */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-yellow-500" />
                  <div>
                    <Label className="font-semibold">Conquistas Desbloqueadas</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando você alcança novas conquistas
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.conquistasDesbloqueadas}
                  onCheckedChange={() => handleToggleNotificacao('conquistasDesbloqueadas')}
                />
              </div>

              {/* Ranking Atualizado */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-cyan-500" />
                  <div>
                    <Label className="font-semibold">Ranking Atualizado</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando sua posição no ranking muda
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.rankingAtualizado}
                  onCheckedChange={() => handleToggleNotificacao('rankingAtualizado')}
                />
              </div>

              {/* Respostas aos Comentários */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-pink-500" />
                  <div>
                    <Label className="font-semibold">Respostas aos Comentários</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quando alguém responde seus comentários
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notificacoes.respostasComentarios}
                  onCheckedChange={() => handleToggleNotificacao('respostasComentarios')}
                />
              </div>
            </CardContent>
          </Card>

          {/* Canais de Notificação */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-blue-500" />
                Canais de Notificação
              </CardTitle>
              <CardDescription>
                Escolha como você deseja receber as notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Push */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-blue-500" />
                  <div>
                    <Label className="font-semibold">Notificações Push</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receba notificações no navegador
                    </p>
                  </div>
                </div>
                <Switch
                  checked={canais.push}
                  onCheckedChange={() => handleToggleCanal('push')}
                />
              </div>

              {/* Email */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-500" />
                  <div>
                    <Label className="font-semibold">E-mail</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receba resumos por e-mail
                    </p>
                  </div>
                </div>
                <Switch
                  checked={canais.email}
                  onCheckedChange={() => handleToggleCanal('email')}
                />
              </div>

              {/* SMS */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-purple-500" />
                  <div>
                    <Label className="font-semibold">SMS</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receba notificações por SMS (apenas urgentes)
                    </p>
                  </div>
                </div>
                <Switch
                  checked={canais.sms}
                  onCheckedChange={() => handleToggleCanal('sms')}
                />
              </div>
            </CardContent>
          </Card>

          {/* Frequência */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-orange-500" />
                Frequência de Notificações
              </CardTitle>
              <CardDescription>
                Controle com que frequência você recebe notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="mb-2 block">Frequência</Label>
                <Select value={frequencia} onValueChange={setFrequencia}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="imediato">Imediato</SelectItem>
                    <SelectItem value="agrupado-1h">Agrupado (a cada 1 hora)</SelectItem>
                    <SelectItem value="agrupado-3h">Agrupado (a cada 3 horas)</SelectItem>
                    <SelectItem value="diario">Resumo Diário</SelectItem>
                    <SelectItem value="semanal">Resumo Semanal</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {frequencia === 'imediato' && 'Receba notificações assim que acontecerem'}
                  {frequencia === 'agrupado-1h' && 'Receba um resumo a cada hora'}
                  {frequencia === 'agrupado-3h' && 'Receba um resumo a cada 3 horas'}
                  {frequencia === 'diario' && 'Receba um resumo diário às 18h'}
                  {frequencia === 'semanal' && 'Receba um resumo semanal toda segunda-feira'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Horário Silencioso */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-gray-500" />
                Horário Silencioso
              </CardTitle>
              <CardDescription>
                Defina um período sem notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <Label className="font-semibold">Ativar Horário Silencioso</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Não receber notificações durante este período
                  </p>
                </div>
                <Switch
                  checked={horarioSilencioso}
                  onCheckedChange={setHorarioSilencioso}
                />
              </div>

              {horarioSilencioso && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Início</Label>
                    <Select value={horarioInicio} onValueChange={setHorarioInicio}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={`${i.toString().padStart(2, '0')}:00`}>
                            {`${i.toString().padStart(2, '0')}:00`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Fim</Label>
                    <Select value={horarioFim} onValueChange={setHorarioFim}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={`${i.toString().padStart(2, '0')}:00`}>
                            {`${i.toString().padStart(2, '0')}:00`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Botões de Ação */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => router.push('/comunidade')}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSalvar}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              Salvar Configurações
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
