"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Plus,
  Search,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Package,
  Building2,
  X
} from 'lucide-react';
import { getFornecedores, addFornecedor, updateFornecedor, deleteFornecedor, getIngredientes } from '@/lib/storage';
import { Fornecedor, Ingrediente } from '@/lib/types';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function FornecedoresPage() {
  const router = useRouter();
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [busca, setBusca] = useState('');
  const [dialogAberto, setDialogAberto] = useState(false);
  const [fornecedorEditando, setFornecedorEditando] = useState<Fornecedor | null>(null);
  const [formData, setFormData] = useState({
    nome: '',
    contato: '',
    email: '',
    telefone: '',
    endereco: '',
    observacoes: ''
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = () => {
    setFornecedores(getFornecedores());
    setIngredientes(getIngredientes());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (fornecedorEditando) {
      const fornecedorAtualizado: Fornecedor = {
        ...fornecedorEditando,
        ...formData,
      };
      updateFornecedor(fornecedorEditando.id, fornecedorAtualizado);
      toast.success('Fornecedor atualizado com sucesso!');
    } else {
      const novoFornecedor: Fornecedor = {
        id: Date.now().toString(),
        ...formData,
        ingredientesFornecidos: [],
        dataCadastro: new Date().toISOString(),
      };
      addFornecedor(novoFornecedor);
      toast.success('Fornecedor cadastrado com sucesso!');
    }

    resetForm();
    carregarDados();
  };

  const handleEditar = (fornecedor: Fornecedor) => {
    setFornecedorEditando(fornecedor);
    setFormData({
      nome: fornecedor.nome,
      contato: fornecedor.contato,
      email: fornecedor.email || '',
      telefone: fornecedor.telefone || '',
      endereco: fornecedor.endereco || '',
      observacoes: fornecedor.observacoes || ''
    });
    setDialogAberto(true);
  };

  const handleDeletar = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este fornecedor?')) {
      deleteFornecedor(id);
      carregarDados();
      toast.success('Fornecedor excluído com sucesso!');
    }
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      contato: '',
      email: '',
      telefone: '',
      endereco: '',
      observacoes: ''
    });
    setFornecedorEditando(null);
    setDialogAberto(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const fornecedoresFiltrados = fornecedores.filter(f =>
    f.nome.toLowerCase().includes(busca.toLowerCase()) ||
    f.contato.toLowerCase().includes(busca.toLowerCase()) ||
    f.email?.toLowerCase().includes(busca.toLowerCase())
  );

  const getIngredientesFornecedor = (ingredienteIds: string[]) => {
    return ingredientes.filter(ing => ingredienteIds.includes(ing.id));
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
                  <Building2 className="w-6 h-6" />
                  Gerenciamento de Fornecedores
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {fornecedores.length} fornecedor{fornecedores.length !== 1 ? 'es' : ''} cadastrado{fornecedores.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <Button
              onClick={() => setDialogAberto(true)}
              className="gap-2 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
            >
              <Plus className="w-4 h-4" />
              Novo Fornecedor
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Busca e Filtros */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Buscar por nome, contato ou e-mail..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Lista de Fornecedores */}
          {fornecedoresFiltrados.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {busca ? 'Nenhum fornecedor encontrado' : 'Nenhum fornecedor cadastrado'}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {busca 
                    ? 'Tente buscar com outros termos' 
                    : 'Comece cadastrando seu primeiro fornecedor'}
                </p>
                {!busca && (
                  <Button
                    onClick={() => setDialogAberto(true)}
                    className="gap-2 bg-gradient-to-r from-blue-500 to-green-500"
                  >
                    <Plus className="w-4 h-4" />
                    Cadastrar Fornecedor
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fornecedoresFiltrados.map((fornecedor) => {
                const ingredientesFornecidos = getIngredientesFornecedor(fornecedor.ingredientesFornecidos);
                
                return (
                  <Card key={fornecedor.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-blue-500" />
                            {fornecedor.nome}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            Cadastrado em {new Date(fornecedor.dataCadastro).toLocaleDateString('pt-BR')}
                          </CardDescription>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditar(fornecedor)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeletar(fornecedor.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {fornecedor.contato && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700 dark:text-gray-300">{fornecedor.contato}</span>
                        </div>
                      )}
                      
                      {fornecedor.telefone && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700 dark:text-gray-300">{fornecedor.telefone}</span>
                        </div>
                      )}

                      {fornecedor.email && (
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700 dark:text-gray-300">{fornecedor.email}</span>
                        </div>
                      )}

                      {fornecedor.endereco && (
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300">{fornecedor.endereco}</span>
                        </div>
                      )}

                      {ingredientesFornecidos.length > 0 && (
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-2 mb-2">
                            <Package className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Ingredientes Fornecidos:
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {ingredientesFornecidos.map(ing => (
                              <Badge key={ing.id} variant="secondary" className="text-xs">
                                {ing.nome}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {fornecedor.observacoes && (
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                            {fornecedor.observacoes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Dialog de Cadastro/Edição */}
      <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {fornecedorEditando ? 'Editar Fornecedor' : 'Novo Fornecedor'}
            </DialogTitle>
            <DialogDescription>
              Preencha as informações do fornecedor
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome do Fornecedor *</Label>
              <Input
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Distribuidora ABC"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contato">Contato Principal *</Label>
                <Input
                  id="contato"
                  name="contato"
                  value={formData.contato}
                  onChange={handleChange}
                  placeholder="Nome do contato"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="contato@fornecedor.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endereco">Endereço</Label>
              <Input
                id="endereco"
                name="endereco"
                value={formData.endereco}
                onChange={handleChange}
                placeholder="Rua, número, bairro, cidade"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="observacoes">Observações</Label>
              <Textarea
                id="observacoes"
                name="observacoes"
                value={formData.observacoes}
                onChange={handleChange}
                placeholder="Informações adicionais sobre o fornecedor..."
                rows={3}
              />
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
              >
                {fornecedorEditando ? 'Atualizar' : 'Cadastrar'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
