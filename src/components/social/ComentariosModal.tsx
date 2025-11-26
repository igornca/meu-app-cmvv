'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  MessageCircle,
  Heart,
  MoreHorizontal,
  Reply,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Comentario, Usuario } from '@/lib/social-types';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface ComentariosModalProps {
  postId: string;
  isOpen: boolean;
  onClose: () => void;
  initialCommentsCount: number;
  onCommentsCountChange: (count: number) => void;
}

export default function ComentariosModal({
  postId,
  isOpen,
  onClose,
  initialCommentsCount,
  onCommentsCountChange
}: ComentariosModalProps) {
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [novoComentario, setNovoComentario] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) {
      loadComentarios();
    }
  }, [isOpen, postId]);

  const loadComentarios = async () => {
    setLoading(true);
    try {
      // TODO: Implementar carregamento real de comentários
      // Mock data por enquanto
      const mockComentarios: Comentario[] = [
        {
          id: '1',
          post_id: postId,
          autor_id: '3',
          corpo: 'Excelente dica! Já implementei algo similar e reduzi 12% do CMV.',
          criado_em: new Date(Date.now() - 3600000).toISOString(),
          autor: {
            id: '3',
            nome: 'Carlos Oliveira',
            handle: 'carlos.pizza',
            foto: '',
            plano: 'Pro'
          }
        },
        {
          id: '2',
          post_id: postId,
          autor_id: '4',
          corpo: 'Concordo totalmente. Padronização é chave para o sucesso.',
          criado_em: new Date(Date.now() - 1800000).toISOString(),
          autor: {
            id: '4',
            nome: 'Ana Costa',
            handle: 'ana.cafe',
            foto: '',
            plano: 'Básico'
          }
        }
      ];

      setComentarios(mockComentarios);
      onCommentsCountChange(mockComentarios.length);
    } catch (error) {
      console.error('Erro ao carregar comentários:', error);
      toast.error('Erro ao carregar comentários');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComentario = async () => {
    if (!novoComentario.trim()) return;

    setSubmitting(true);
    try {
      // TODO: Implementar criação real de comentário
      const novoComent: Comentario = {
        id: Date.now().toString(),
        post_id: postId,
        autor_id: 'current-user', // TODO: pegar do auth
        corpo: novoComentario,
        criado_em: new Date().toISOString(),
        reply_to_id: replyTo || undefined,
        autor: {
          id: 'current-user',
          nome: 'Você',
          handle: 'voce',
          foto: '',
          plano: 'Pro'
        }
      };

      setComentarios(prev => [novoComent, ...prev]);
      setNovoComentario('');
      setReplyTo(null);
      onCommentsCountChange(comentarios.length + 1);
      toast.success('Comentário adicionado!');
    } catch (error) {
      console.error('Erro ao adicionar comentário:', error);
      toast.error('Erro ao adicionar comentário');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleReplies = (comentarioId: string) => {
    setExpandedReplies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(comentarioId)) {
        newSet.delete(comentarioId);
      } else {
        newSet.add(comentarioId);
      }
      return newSet;
    });
  };

  const renderComentario = (comentario: Comentario, isReply = false) => (
    <div key={comentario.id} className={`${isReply ? 'ml-8 mt-3' : 'mb-4'} flex gap-3`}>
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarImage src={comentario.autor?.foto} />
        <AvatarFallback className="text-xs">
          {comentario.autor?.nome?.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">
              {comentario.autor?.nome}
            </span>
            {comentario.autor?.plano !== 'Básico' && (
              <Badge variant="secondary" className="text-xs">
                {comentario.autor.plano}
              </Badge>
            )}
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(comentario.criado_em), { locale: ptBR })}
            </span>
          </div>

          <p className="text-sm text-gray-900 dark:text-gray-100">
            {comentario.corpo}
          </p>
        </div>

        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
          <Button
            variant="ghost"
            size="sm"
            className="h-auto p-0 text-xs hover:text-red-600"
          >
            <Heart className="w-3 h-3 mr-1" />
            Curtir
          </Button>

          {!isReply && (
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 text-xs hover:text-blue-600"
              onClick={() => setReplyTo(comentario.id)}
            >
              <Reply className="w-3 h-3 mr-1" />
              Responder
            </Button>
          )}

          <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
            <MoreHorizontal className="w-3 h-3" />
          </Button>
        </div>

        {/* Respostas */}
        {comentario.replies && comentario.replies.length > 0 && (
          <div className="mt-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 text-xs text-blue-600"
              onClick={() => toggleReplies(comentario.id)}
            >
              {expandedReplies.has(comentario.id) ? (
                <>
                  <ChevronUp className="w-3 h-3 mr-1" />
                  Ocultar {comentario.replies.length} resposta{comentario.replies.length !== 1 ? 's' : ''}
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3 mr-1" />
                  Ver {comentario.replies.length} resposta{comentario.replies.length !== 1 ? 's' : ''}
                </>
              )}
            </Button>

            {expandedReplies.has(comentario.id) && (
              <div className="mt-2">
                {comentario.replies.map(reply => renderComentario(reply, true))}
              </div>
            )}
          </div>
        )}

        {/* Formulário de resposta */}
        {replyTo === comentario.id && (
          <div className="mt-3 ml-8">
            <div className="flex gap-2">
              <Textarea
                placeholder={`Responder a ${comentario.autor?.nome}...`}
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <div className="flex flex-col gap-2">
                <Button
                  size="sm"
                  onClick={handleSubmitComentario}
                  disabled={submitting || !novoComentario.trim()}
                >
                  {submitting ? '...' : 'Enviar'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setReplyTo(null);
                    setNovoComentario('');
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[80vh] flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Comentários</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-2 text-gray-500">Carregando comentários...</p>
            </div>
          ) : comentarios.length > 0 ? (
            comentarios.map(comentario => renderComentario(comentario))
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Nenhum comentário ainda.</p>
              <p className="text-sm text-gray-400">Seja o primeiro a comentar!</p>
            </div>
          )}
        </div>

        {/* Formulário de novo comentário */}
        <div className="p-4 border-t">
          <div className="flex gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src="" />
              <AvatarFallback>V</AvatarFallback>
            </Avatar>

            <div className="flex-1 flex gap-2">
              <Textarea
                placeholder="Escreva um comentário..."
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                className="min-h-[60px]"
                disabled={submitting}
              />
              <div className="flex flex-col gap-2">
                <Button
                  onClick={handleSubmitComentario}
                  disabled={submitting || !novoComentario.trim()}
                >
                  {submitting ? '...' : 'Comentar'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}