"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  ArrowLeft, 
  MessageCircle, 
  Mail, 
  Phone, 
  BookOpen,
  Send,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuportePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular envio de mensagem
    toast.success('Mensagem enviada com sucesso! Nossa equipe responderá em breve.');
    setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Suporte ao Cliente
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Estamos aqui para ajudar você
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Canais de Atendimento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500">
              <CardHeader className="text-center">
                <div className="mx-auto bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-lg">Chat Online</CardTitle>
                <CardDescription>Resposta imediata</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                  Iniciar Chat
                </Button>
                <div className="flex items-center justify-center gap-2 mt-3 text-sm text-green-600 dark:text-green-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Online agora
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardHeader className="text-center">
                <div className="mx-auto bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-lg">E-mail</CardTitle>
                <CardDescription>Resposta em até 24h</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  suporte@cmvrestaurante.com
                </p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.location.href = 'mailto:suporte@cmvrestaurante.com'}
                >
                  Enviar E-mail
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardHeader className="text-center">
                <div className="mx-auto bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-lg">Telefone</CardTitle>
                <CardDescription>Seg-Sex 9h às 18h</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  0800 123 4567
                </p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.location.href = 'tel:08001234567'}
                >
                  Ligar Agora
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardHeader className="text-center">
                <div className="mx-auto bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-3">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-lg">Base de Conhecimento</CardTitle>
                <CardDescription>Artigos e tutoriais</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => router.push('/faq')}
                >
                  Ver FAQ
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Formulário de Contato */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                Envie sua Mensagem
              </CardTitle>
              <CardDescription>
                Preencha o formulário abaixo e nossa equipe entrará em contato
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assunto">Assunto</Label>
                  <Input
                    id="assunto"
                    name="assunto"
                    value={formData.assunto}
                    onChange={handleChange}
                    placeholder="Sobre o que você precisa de ajuda?"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem">Mensagem</Label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Descreva sua dúvida ou problema em detalhes..."
                    rows={6}
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Informações Adicionais */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <CardTitle className="text-base">Horário de Atendimento</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 dark:text-gray-400">
                <p>Segunda a Sexta: 9h às 18h</p>
                <p>Sábado: 9h às 13h</p>
                <p>Domingo: Fechado</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <CardTitle className="text-base">Tempo de Resposta</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 dark:text-gray-400">
                <p>Chat: Imediato</p>
                <p>E-mail: Até 24 horas</p>
                <p>Telefone: Imediato</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-purple-500" />
                  <CardTitle className="text-base">Recursos Úteis</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-blue-600 dark:text-blue-400"
                  onClick={() => router.push('/faq')}
                >
                  Perguntas Frequentes
                </Button>
                <br />
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-blue-600 dark:text-blue-400"
                >
                  Tutoriais em Vídeo
                </Button>
                <br />
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-blue-600 dark:text-blue-400"
                >
                  Guia do Usuário
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
