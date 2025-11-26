"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Bell,
  CheckCheck,
  Trash2,
  AlertTriangle,
  TrendingUp,
  FileText,
  Info,
  X
} from 'lucide-react';
import { getNotificacoes, marcarNotificacaoLida, marcarTodasLidas, deleteNotificacao } from '@/lib/storage';
import { Notificacao } from '@/lib/types';
import { toast } from 'sonner';

export default function NotificacoesPage() {
  const router = useRouter();
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const [filtro, setFiltro] = useState<'todas' | 'nao-lidas' | 'lidas'>('todas');

  useEffect(() => {
    carregarNotificacoes();
  }, []);

  const carregarNotificacoes = () => {
    setNotificacoes(getNotificacoes());
  };

  const handleMarcarLida = (id: string) => {
    marcarNotificacaoLida(id);
    carregarNotificacoes();
    toast.success('Notificação marcada como lida');
  };

  const handleMarcarTodasLidas = () => {
    marcarTodasLidas();
    carregarNotificacoes();
    toast.success('Todas as notificações foram marcadas como lidas');
  };

  const handleDeletar = (id: string) => {
    deleteNotificacao(id);
    carregarNotificacoes();
    toast.success('Notificação removida');
  };

  const notificacoesFiltradas = notificacoes.filter(n => {
    if (filtro === 'nao-lidas') return !n.lida;
    if (filtro === 'lidas') return n.lida;
    return true;
  });

  const naoLidas = notificacoes.filter(n => !n.lida).length;

  const getIcone = (tipo: Notificacao['tipo']) => {
    switch (tipo) {
      case 'alerta-cmv':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'aumento-preco':
        return <TrendingUp className="w-5 h-5 text-orange-500" />;
      case 'novo-relatorio':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'sistema':
        return <Info className="w-5 h-5 text-purple-500" />;
    }
  };

  const getPrioridadeCor = (prioridade: Notificacao['prioridade']) => {
    switch (prioridade) {
      case 'alta':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'media':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'baixa':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
  };

  const formatarData = (data: string) => {
    const date = new Date(data);
    const hoje = new Date();
    const ontem = new Date(hoje);
    ontem.setDate(ontem.getDate() - 1);

    if (date.toDateString() === hoje.toDateString()) {
      return `Hoje às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === ontem.toDateString()) {
      return `Ontem às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('pt-BR', { 
        day: '2-digit', 
        month: 'short', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-6 h-6" />
                  Central de Notificações
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {naoLidas > 0 ? `${naoLidas} notificação${naoLidas > 1 ? 'ões' : ''} não lida${naoLidas > 1 ? 's' : ''}` : 'Todas as notificações lidas'}
                </p>
              </div>
            </div>

            {naoLidas > 0 && (
              <Button
                onClick={handleMarcarTodasLidas}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <CheckCheck className="w-4 h-4" />
                Marcar todas como lidas
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Filtros */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={filtro === 'todas' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFiltro('todas')}
                >
                  Todas ({notificacoes.length})
                </Button>
                <Button
                  variant={filtro === 'nao-lidas' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFiltro('nao-lidas')}
                >
                  Não Lidas ({naoLidas})
                </Button>
                <Button
                  variant={filtro === 'lidas' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFiltro('lidas')}
                >
                  Lidas ({notificacoes.length - naoLidas})
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Notificações */}
          {notificacoesFiltradas.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Bell className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Nenhuma notificação
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {filtro === 'nao-lidas' 
                    ? 'Você não tem notificações não lidas' 
                    : filtro === 'lidas'
                    ? 'Você não tem notificações lidas'
                    : 'Você não tem notificações no momento'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {notificacoesFiltradas.map((notificacao) => (
                <Card 
                  key={notificacao.id}
                  className={`transition-all hover:shadow-md ${
                    !notificacao.lida 
                      ? 'border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20' 
                      : 'opacity-75'
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        {getIcone(notificacao.tipo)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {notificacao.titulo}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {notificacao.mensagem}
                            </p>
                          </div>
                          
                          <Badge className={getPrioridadeCor(notificacao.prioridade)}>
                            {notificacao.prioridade}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatarData(notificacao.data)}
                          </span>

                          <div className="flex items-center gap-2">
                            {!notificacao.lida && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMarcarLida(notificacao.id)}
                                className="h-8 text-xs"
                              >
                                <CheckCheck className="w-3 h-3 mr-1" />
                                Marcar como lida
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeletar(notificacao.id)}
                              className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        {notificacao.link && (
                          <Button
                            variant="link"
                            size="sm"
                            className="p-0 h-auto mt-2 text-blue-600 dark:text-blue-400"
                            onClick={() => router.push(notificacao.link!)}
                          >
                            Ver detalhes →
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
