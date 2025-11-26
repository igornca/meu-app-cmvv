"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  Palette, 
  DollarSign, 
  Bell, 
  Database,
  AlertTriangle,
  Save,
  RotateCcw
} from 'lucide-react';
import { toast } from 'sonner';

interface Configuracoes {
  // Tema
  darkMode: boolean;
  
  // Margens de lucro padrão
  margemPadrao1: number;
  margemPadrao2: number;
  margemPadrao3: number;
  
  // Alertas
  alertaCMVAlto: boolean;
  limiteCMVAlto: number;
  alertaAumentoPreco: boolean;
  percentualAumentoPreco: number;
  
  // Preferências gerais
  moedaSimbolo: string;
  casasDecimais: number;
  autoSalvar: boolean;
}

const configuracoesDefault: Configuracoes = {
  darkMode: false,
  margemPadrao1: 30,
  margemPadrao2: 40,
  margemPadrao3: 50,
  alertaCMVAlto: true,
  limiteCMVAlto: 35,
  alertaAumentoPreco: true,
  percentualAumentoPreco: 10,
  moedaSimbolo: 'R$',
  casasDecimais: 2,
  autoSalvar: true,
};

interface ConfiguracoesTabProps {
  onDarkModeChange: (enabled: boolean) => void;
}

export default function ConfiguracoesTab({ onDarkModeChange }: ConfiguracoesTabProps) {
  const [config, setConfig] = useState<Configuracoes>(configuracoesDefault);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    // Carregar configurações do localStorage
    const savedConfig = localStorage.getItem('cmv_configuracoes');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      setConfig(parsed);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('cmv_configuracoes', JSON.stringify(config));
    onDarkModeChange(config.darkMode);
    setHasChanges(false);
    toast.success('Configurações salvas com sucesso!');
  };

  const handleReset = () => {
    setConfig(configuracoesDefault);
    setHasChanges(true);
    toast.info('Configurações restauradas para o padrão');
  };

  const updateConfig = (key: keyof Configuracoes, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Settings className="w-8 h-8 text-blue-500" />
            Configurações
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Personalize as preferências do aplicativo
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Restaurar Padrão
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            className="gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
          >
            <Save className="w-4 h-4" />
            Salvar Alterações
          </Button>
        </div>
      </div>

      {hasChanges && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-500" />
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Você tem alterações não salvas. Clique em "Salvar Alterações" para aplicar.
          </p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Aparência */}
        <Card className="border-2 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Palette className="w-5 h-5" />
              Aparência
            </CardTitle>
            <CardDescription>
              Personalize a aparência do aplicativo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="darkMode" className="text-base font-medium">
                  Modo Escuro
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Ativar tema escuro para o aplicativo
                </p>
              </div>
              <Switch
                id="darkMode"
                checked={config.darkMode}
                onCheckedChange={(checked) => updateConfig('darkMode', checked)}
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="moedaSimbolo">Símbolo da Moeda</Label>
              <Input
                id="moedaSimbolo"
                value={config.moedaSimbolo}
                onChange={(e) => updateConfig('moedaSimbolo', e.target.value)}
                placeholder="R$"
                className="max-w-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="casasDecimais">Casas Decimais</Label>
              <Input
                id="casasDecimais"
                type="number"
                min="0"
                max="4"
                value={config.casasDecimais}
                onChange={(e) => updateConfig('casasDecimais', parseInt(e.target.value))}
                className="max-w-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Margens de Lucro */}
        <Card className="border-2 hover:border-green-200 dark:hover:border-green-800 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <DollarSign className="w-5 h-5" />
              Margens de Lucro Padrão
            </CardTitle>
            <CardDescription>
              Defina as margens de lucro sugeridas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="margem1">Margem 1 (%)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="margem1"
                  type="number"
                  min="0"
                  max="100"
                  value={config.margemPadrao1}
                  onChange={(e) => updateConfig('margemPadrao1', parseFloat(e.target.value))}
                  className="max-w-[120px]"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="margem2">Margem 2 (%)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="margem2"
                  type="number"
                  min="0"
                  max="100"
                  value={config.margemPadrao2}
                  onChange={(e) => updateConfig('margemPadrao2', parseFloat(e.target.value))}
                  className="max-w-[120px]"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="margem3">Margem 3 (%)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="margem3"
                  type="number"
                  min="0"
                  max="100"
                  value={config.margemPadrao3}
                  onChange={(e) => updateConfig('margemPadrao3', parseFloat(e.target.value))}
                  className="max-w-[120px]"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mt-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                💡 Essas margens serão usadas como sugestão nos cálculos de CMV
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Alertas e Notificações */}
        <Card className="border-2 hover:border-orange-200 dark:hover:border-orange-800 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
              <Bell className="w-5 h-5" />
              Alertas e Notificações
            </CardTitle>
            <CardDescription>
              Configure quando receber alertas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="alertaCMV" className="text-base font-medium">
                    Alertar CMV Alto
                  </Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Avisar quando CMV exceder o limite
                  </p>
                </div>
                <Switch
                  id="alertaCMV"
                  checked={config.alertaCMVAlto}
                  onCheckedChange={(checked) => updateConfig('alertaCMVAlto', checked)}
                />
              </div>

              {config.alertaCMVAlto && (
                <div className="space-y-2 ml-4 pl-4 border-l-2 border-orange-200 dark:border-orange-800">
                  <Label htmlFor="limiteCMV">Limite de CMV (%)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="limiteCMV"
                      type="number"
                      min="0"
                      max="100"
                      value={config.limiteCMVAlto}
                      onChange={(e) => updateConfig('limiteCMVAlto', parseFloat(e.target.value))}
                      className="max-w-[120px]"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="alertaPreco" className="text-base font-medium">
                    Alertar Aumento de Preço
                  </Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Avisar quando preço aumentar muito
                  </p>
                </div>
                <Switch
                  id="alertaPreco"
                  checked={config.alertaAumentoPreco}
                  onCheckedChange={(checked) => updateConfig('alertaAumentoPreco', checked)}
                />
              </div>

              {config.alertaAumentoPreco && (
                <div className="space-y-2 ml-4 pl-4 border-l-2 border-orange-200 dark:border-orange-800">
                  <Label htmlFor="percentualAumento">Percentual de Aumento (%)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="percentualAumento"
                      type="number"
                      min="0"
                      max="100"
                      value={config.percentualAumentoPreco}
                      onChange={(e) => updateConfig('percentualAumentoPreco', parseFloat(e.target.value))}
                      className="max-w-[120px]"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Dados e Armazenamento */}
        <Card className="border-2 hover:border-purple-200 dark:hover:border-purple-800 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
              <Database className="w-5 h-5" />
              Dados e Armazenamento
            </CardTitle>
            <CardDescription>
              Gerencie como seus dados são salvos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="autoSalvar" className="text-base font-medium">
                  Salvamento Automático
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Salvar alterações automaticamente
                </p>
              </div>
              <Switch
                id="autoSalvar"
                checked={config.autoSalvar}
                onCheckedChange={(checked) => updateConfig('autoSalvar', checked)}
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Informações de Armazenamento
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Local de armazenamento:</span>
                  <span className="font-medium">Navegador (LocalStorage)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Backup recomendado:</span>
                  <span className="font-medium">Semanal</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3">
              <p className="text-sm text-purple-800 dark:text-purple-200">
                💾 Use a função Exportar no menu superior para fazer backup dos seus dados
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informações Adicionais */}
      <Card className="border-2 border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-gray-700 dark:text-gray-300">
            Sobre o Aplicativo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">CMV</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Restaurante Pro</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">v1.0</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Versão Atual</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">2024</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Ano de Lançamento</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
