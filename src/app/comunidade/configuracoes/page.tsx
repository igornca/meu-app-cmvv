"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  ArrowLeft, 
  Settings,
  User,
  Lock,
  Eye,
  EyeOff,
  Globe,
  Shield,
  Trash2,
  Camera
} from 'lucide-react';
import { toast } from 'sonner';

export default function ConfiguracoesComunidadePage() {
  const router = useRouter();
  
  // Estados do perfil
  const [nome, setNome] = useState('Você');
  const [bio, setBio] = useState('Chef apaixonado por gastronomia e gestão eficiente');
  const [localizacao, setLocalizacao] = useState('São Paulo, SP');
  const [especialidade, setEspecialidade] = useState('lanches');
  
  // Estados de privacidade
  const [perfilPublico, setPerfilPublico] = useState(true);
  const [mostrarCMV, setMostrarCMV] = useState(false);
  const [mostrarRanking, setMostrarRanking] = useState(true);
  const [aceitarMensagens, setAceitarMensagens] = useState(true);
  
  // Estados de segurança
  const [autenticacaoDoisFatores, setAutenticacaoDoisFatores] = useState(false);

  const handleSalvar = () => {
    toast.success('Configurações salvas com sucesso!');
  };

  const handleExcluirConta = () => {
    if (confirm('Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.')) {
      toast.success('Conta excluída com sucesso');
      router.push('/');
    }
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
                  Configurações da Comunidade
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Personalize seu perfil e privacidade
                </p>
              </div>
            </div>

            <Button
              onClick={handleSalvar}
              className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Settings className="w-4 h-4" />
              Salvar Alterações
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Perfil */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-purple-500" />
                Informações do Perfil
              </CardTitle>
              <CardDescription>
                Atualize suas informações públicas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <Avatar className="w-24 h-24">
                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-3xl font-bold">
                    VC
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="gap-2">
                    <Camera className="w-4 h-4" />
                    Alterar Foto
                  </Button>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    JPG, PNG ou GIF. Máximo 5MB.
                  </p>
                </div>
              </div>

              {/* Nome */}
              <div>
                <Label>Nome de Exibição</Label>
                <Input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  className="mt-2"
                />
              </div>

              {/* Bio */}
              <div>
                <Label>Biografia</Label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Conte um pouco sobre você..."
                  rows={4}
                  className="mt-2 resize-none"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {bio.length}/200 caracteres
                </p>
              </div>

              {/* Localização */}
              <div>
                <Label>Localização</Label>
                <Input
                  value={localizacao}
                  onChange={(e) => setLocalizacao(e.target.value)}
                  placeholder="Cidade, Estado"
                  className="mt-2"
                />
              </div>

              {/* Especialidade */}
              <div>
                <Label>Especialidade</Label>
                <Select value={especialidade} onValueChange={setEspecialidade}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lanches">Lanches</SelectItem>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                    <SelectItem value="confeitaria">Confeitaria</SelectItem>
                    <SelectItem value="pizzaria">Pizzaria</SelectItem>
                    <SelectItem value="food-truck">Food Truck</SelectItem>
                    <SelectItem value="delivery">Delivery</SelectItem>
                    <SelectItem value="outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Privacidade */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-500" />
                Privacidade
              </CardTitle>
              <CardDescription>
                Controle quem pode ver suas informações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Perfil Público */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-green-500" />
                  <div>
                    <Label className="font-semibold">Perfil Público</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Seu perfil pode ser visto por todos
                    </p>
                  </div>
                </div>
                <Switch
                  checked={perfilPublico}
                  onCheckedChange={setPerfilPublico}
                />
              </div>

              {/* Mostrar CMV */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <EyeOff className="w-5 h-5 text-orange-500" />
                  <div>
                    <Label className="font-semibold">Mostrar CMV no Ranking</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Outros usuários podem ver seu CMV
                    </p>
                  </div>
                </div>
                <Switch
                  checked={mostrarCMV}
                  onCheckedChange={setMostrarCMV}
                />
              </div>

              {/* Mostrar Ranking */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-purple-500" />
                  <div>
                    <Label className="font-semibold">Aparecer no Ranking</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Seu nome aparece no ranking público
                    </p>
                  </div>
                </div>
                <Switch
                  checked={mostrarRanking}
                  onCheckedChange={setMostrarRanking}
                />
              </div>

              {/* Aceitar Mensagens */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-blue-500" />
                  <div>
                    <Label className="font-semibold">Aceitar Mensagens Diretas</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Outros usuários podem te enviar mensagens
                    </p>
                  </div>
                </div>
                <Switch
                  checked={aceitarMensagens}
                  onCheckedChange={setAceitarMensagens}
                />
              </div>
            </CardContent>
          </Card>

          {/* Segurança */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-500" />
                Segurança
              </CardTitle>
              <CardDescription>
                Proteja sua conta
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Autenticação de Dois Fatores */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-green-500" />
                  <div>
                    <Label className="font-semibold">Autenticação de Dois Fatores</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Adicione uma camada extra de segurança
                    </p>
                  </div>
                </div>
                <Switch
                  checked={autenticacaoDoisFatores}
                  onCheckedChange={setAutenticacaoDoisFatores}
                />
              </div>

              {/* Alterar Senha */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Label className="font-semibold mb-3 block">Alterar Senha</Label>
                <div className="space-y-3">
                  <Input type="password" placeholder="Senha atual" />
                  <Input type="password" placeholder="Nova senha" />
                  <Input type="password" placeholder="Confirmar nova senha" />
                  <Button variant="outline" className="w-full">
                    Atualizar Senha
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Zona de Perigo */}
          <Card className="border-red-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-500">
                <Trash2 className="w-5 h-5" />
                Zona de Perigo
              </CardTitle>
              <CardDescription>
                Ações irreversíveis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <Label className="font-semibold text-red-700 dark:text-red-400 mb-2 block">
                  Excluir Conta
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Uma vez excluída, sua conta não poderá ser recuperada. Todos os seus posts, comentários e dados serão permanentemente removidos.
                </p>
                <Button
                  variant="destructive"
                  onClick={handleExcluirConta}
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir Minha Conta
                </Button>
              </div>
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
              Salvar Alterações
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
