'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Image,
  Video,
  Link,
  ChefHat,
  Wrench,
  X,
  Plus,
  Eye,
  Globe,
  Lock,
  Users,
  ArrowLeft
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type PostType = 'texto' | 'foto' | 'video' | 'enquete' | 'link' | 'receita' | 'servico';

interface MediaFile {
  file: File;
  preview: string;
  type: 'image' | 'video';
}

export default function CriarPostPage() {
  const router = useRouter();
  const [tipo, setTipo] = useState<PostType>('texto');
  const [titulo, setTitulo] = useState('');
  const [corpo, setCorpo] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [currentHashtag, setCurrentHashtag] = useState('');
  const [visibilidade, setVisibilidade] = useState<'publico' | 'seguidores' | 'privado'>('publico');
  const [midias, setMidias] = useState<MediaFile[]>([]);
  const [linkExterno, setLinkExterno] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Campos específicos por tipo
  const [receitaId, setReceitaId] = useState('');
  const [servicoId, setServicoId] = useState('');

  const handleAddHashtag = () => {
    if (currentHashtag.trim() && !hashtags.includes(currentHashtag.trim())) {
      setHashtags([...hashtags, currentHashtag.trim()]);
      setCurrentHashtag('');
    }
  };

  const handleRemoveHashtag = (hashtag: string) => {
    setHashtags(hashtags.filter(h => h !== hashtag));
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/') && midias.length < 4) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const preview = e.target?.result as string;
          setMidias(prev => [...prev, { file, preview, type: 'image' }]);
        };
        reader.readAsDataURL(file);
      } else if (file.type.startsWith('video/') && midias.length < 1) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const preview = e.target?.result as string;
          setMidias(prev => [...prev, { file, preview, type: 'video' }]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleRemoveMedia = (index: number) => {
    setMidias(midias.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // TODO: Implementar criação de post via Supabase
      console.log('Criando post:', {
        tipo,
        titulo,
        corpo,
        hashtags,
        visibilidade,
        midias: midias.map(m => m.file),
        linkExterno,
        receitaId,
        servicoId
      });

      // Simular delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // TODO: Redirecionar para o post criado
      router.push('/comunidade/feed');
    } catch (error) {
      console.error('Erro ao criar post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderTipoSelector = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {[
        { type: 'texto' as PostType, label: 'Texto', icon: null },
        { type: 'foto' as PostType, label: 'Foto', icon: Image },
        { type: 'video' as PostType, label: 'Vídeo', icon: Video },
        { type: 'link' as PostType, label: 'Link', icon: Link },
        { type: 'receita' as PostType, label: 'Receita', icon: ChefHat },
        { type: 'servico' as PostType, label: 'Serviço', icon: Wrench },
      ].map(({ type: postType, label, icon: Icon }) => (
        <Button
          key={postType}
          variant={tipo === postType ? 'default' : 'outline'}
          onClick={() => setTipo(postType)}
          className="h-16 flex-col gap-2"
        >
          {Icon && <Icon className="w-5 h-5" />}
          {label}
        </Button>
      ))}
    </div>
  );

  const renderVisibilidadeSelector = () => (
    <div className="space-y-3">
      <Label>Visibilidade</Label>
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: 'publico' as const, label: 'Público', icon: Globe, desc: 'Todos podem ver' },
          { value: 'seguidores' as const, label: 'Seguidores', icon: Users, desc: 'Apenas seguidores' },
          { value: 'privado' as const, label: 'Privado', icon: Lock, desc: 'Apenas eu' },
        ].map(({ value, label, icon: Icon, desc }) => (
          <Button
            key={value}
            variant={visibilidade === value ? 'default' : 'outline'}
            onClick={() => setVisibilidade(value)}
            className="h-20 flex-col gap-2"
          >
            <Icon className="w-5 h-5" />
            <div className="text-center">
              <div className="font-medium">{label}</div>
              <div className="text-xs opacity-75">{desc}</div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );

  const renderMediaUpload = () => {
    if (!['foto', 'video'].includes(tipo)) return null;

    return (
      <div className="space-y-3">
        <Label>Upload de Mídia</Label>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
          <input
            type="file"
            multiple={tipo === 'foto'}
            accept={tipo === 'foto' ? 'image/*' : 'video/*'}
            onChange={handleFileSelect}
            className="hidden"
            id="media-upload"
          />
          <label htmlFor="media-upload" className="cursor-pointer">
            <div className="text-center">
              <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                {tipo === 'foto'
                  ? 'Clique para adicionar fotos (máx. 4)'
                  : 'Clique para adicionar vídeo'
                }
              </p>
            </div>
          </label>
        </div>

        {midias.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {midias.map((media, index) => (
              <div key={index} className="relative">
                {media.type === 'image' ? (
                  <img
                    src={media.preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                ) : (
                  <video
                    src={media.preview}
                    className="w-full h-24 object-cover rounded-lg"
                    muted
                  />
                )}
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 w-6 h-6 p-0"
                  onClick={() => handleRemoveMedia(index)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderLinkInput = () => {
    if (tipo !== 'link') return null;

    return (
      <div className="space-y-3">
        <Label htmlFor="link">Link Externo</Label>
        <Input
          id="link"
          placeholder="https://exemplo.com"
          value={linkExterno}
          onChange={(e) => setLinkExterno(e.target.value)}
        />
      </div>
    );
  };

  const renderReceitaSelector = () => {
    if (tipo !== 'receita') return null;

    return (
      <div className="space-y-3">
        <Label>Selecionar Receita</Label>
        <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Selecione uma receita da sua biblioteca para compartilhar
          </p>
          {/* TODO: Implementar seletor de receitas */}
          <Button variant="outline" size="sm">
            <ChefHat className="w-4 h-4 mr-2" />
            Escolher Receita
          </Button>
        </div>
      </div>
    );
  };

  const renderServicoSelector = () => {
    if (tipo !== 'servico') return null;

    return (
      <div className="space-y-3">
        <Label>Selecionar Serviço</Label>
        <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Selecione um serviço para divulgar
          </p>
          {/* TODO: Implementar seletor de serviços */}
          <Button variant="outline" size="sm">
            <Wrench className="w-4 h-4 mr-2" />
            Escolher Serviço
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Criar Post
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Compartilhe seu conhecimento
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isLoading || !corpo.trim()}
                className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
              >
                {isLoading ? 'Publicando...' : 'Publicar'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Que tipo de post você quer criar?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {renderTipoSelector()}

              {(tipo === 'foto' || tipo === 'video' || tipo === 'link' || tipo === 'receita' || tipo === 'servico') && (
                <div className="space-y-3">
                  <Label htmlFor="titulo">Título (opcional)</Label>
                  <Input
                    id="titulo"
                    placeholder="Dê um título ao seu post..."
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                  />
                </div>
              )}

              <div className="space-y-3">
                <Label htmlFor="corpo">
                  {tipo === 'texto' ? 'Conteúdo' : 'Descrição'}
                </Label>
                <Textarea
                  id="corpo"
                  placeholder={
                    tipo === 'texto'
                      ? 'O que você quer compartilhar?'
                      : 'Descreva seu post...'
                  }
                  value={corpo}
                  onChange={(e) => setCorpo(e.target.value)}
                  rows={4}
                />
              </div>

              {renderMediaUpload()}
              {renderLinkInput()}
              {renderReceitaSelector()}
              {renderServicoSelector()}

              <div className="space-y-3">
                <Label>Hashtags</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Adicione hashtags..."
                    value={currentHashtag}
                    onChange={(e) => setCurrentHashtag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddHashtag()}
                  />
                  <Button onClick={handleAddHashtag} size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {hashtags.map((hashtag) => (
                      <Badge key={hashtag} variant="secondary" className="gap-1">
                        #{hashtag}
                        <X
                          className="w-3 h-3 cursor-pointer"
                          onClick={() => handleRemoveHashtag(hashtag)}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {renderVisibilidadeSelector()}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}