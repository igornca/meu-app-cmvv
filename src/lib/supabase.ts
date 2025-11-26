import { createClient } from '@supabase/supabase-js'
import { Post, Usuario, Comentario, Reacao, Seguidor, Grupo, TopicoForum, RespostaForum, AnuncioServico, Notificacao } from './social-types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// For server-side operations with service role
export const supabaseAdmin = createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY!)

// Funções para Usuários
export const getUsuario = async (id: string): Promise<Usuario | null> => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export const getUsuarioByHandle = async (handle: string): Promise<Usuario | null> => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('handle', handle)
    .single()

  if (error) throw error
  return data
}

export const updateUsuario = async (id: string, updates: Partial<Usuario>) => {
  const { data, error } = await supabase
    .from('usuarios')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

// Funções para Posts
export const getPosts = async (limit = 20, offset = 0, filter?: { type?: string; userId?: string; hashtag?: string }): Promise<Post[]> => {
  let query = supabase
    .from('posts')
    .select(`
      *,
      autor:usuarios(*)
    `)
    .order('criado_em', { ascending: false })
    .range(offset, offset + limit - 1)

  if (filter?.type === 'seguindo' && filter.userId) {
    // TODO: Implementar filtro por seguindo
  }

  if (filter?.hashtag) {
    query = query.contains('hashtags', [filter.hashtag])
  }

  const { data, error } = await query

  if (error) throw error
  return data || []
}

export const createPost = async (post: Omit<Post, 'id' | 'criado_em'>): Promise<Post> => {
  const { data, error } = await supabase
    .from('posts')
    .insert(post)
    .select(`
      *,
      autor:usuarios(*)
    `)
    .single()

  if (error) throw error
  return data
}

export const updatePost = async (id: string, updates: Partial<Post>) => {
  const { data, error } = await supabase
    .from('posts')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deletePost = async (id: string) => {
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id)

  if (error) throw error
}

// Funções para Reações
export const toggleReacao = async (postId: string, userId: string, tipo: 'like' | 'aplausos' | 'insight') => {
  // Verificar se já existe reação
  const { data: existing } = await supabase
    .from('reacoes')
    .select('*')
    .eq('post_id', postId)
    .eq('autor_id', userId)
    .single()

  if (existing) {
    // Se mesma reação, remover
    if (existing.tipo === tipo) {
      const { error } = await supabase
        .from('reacoes')
        .delete()
        .eq('id', existing.id)

      if (error) throw error
      return null
    } else {
      // Se diferente, atualizar
      const { data, error } = await supabase
        .from('reacoes')
        .update({ tipo })
        .eq('id', existing.id)
        .select()
        .single()

      if (error) throw error
      return data
    }
  } else {
    // Criar nova reação
    const { data, error } = await supabase
      .from('reacoes')
      .insert({
        post_id: postId,
        autor_id: userId,
        tipo
      })
      .select()
      .single()

    if (error) throw error
    return data
  }
}

export const getReacoesCount = async (postId: string) => {
  const { data, error } = await supabase
    .from('reacoes')
    .select('tipo')
    .eq('post_id', postId)

  if (error) throw error

  const counts = {
    like: 0,
    aplausos: 0,
    insight: 0
  }

  data.forEach(reacao => {
    counts[reacao.tipo as keyof typeof counts]++
  })

  return counts
}

// Funções para Comentários
export const getComentarios = async (postId: string): Promise<Comentario[]> => {
  const { data, error } = await supabase
    .from('comentarios')
    .select(`
      *,
      autor:usuarios(*)
    `)
    .eq('post_id', postId)
    .order('criado_em', { ascending: true })

  if (error) throw error
  return data || []
}

export const createComentario = async (comentario: Omit<Comentario, 'id' | 'criado_em'>): Promise<Comentario> => {
  const { data, error } = await supabase
    .from('comentarios')
    .insert(comentario)
    .select(`
      *,
      autor:usuarios(*)
    `)
    .single()

  if (error) throw error
  return data
}

// Funções para Seguidores
export const toggleSeguir = async (seguidorId: string, seguidoId: string) => {
  const { data: existing } = await supabase
    .from('seguidores')
    .select('*')
    .eq('seguidor_id', seguidorId)
    .eq('seguido_id', seguidoId)
    .single()

  if (existing) {
    // Deixar de seguir
    const { error } = await supabase
      .from('seguidores')
      .delete()
      .eq('id', existing.id)

    if (error) throw error
    return false
  } else {
    // Seguir
    const { error } = await supabase
      .from('seguidores')
      .insert({
        seguidor_id: seguidorId,
        seguido_id: seguidoId
      })

    if (error) throw error
    return true
  }
}

export const getSeguidoresCount = async (userId: string) => {
  const { count: seguidores } = await supabase
    .from('seguidores')
    .select('*', { count: 'exact', head: true })
    .eq('seguido_id', userId)

  const { count: seguindo } = await supabase
    .from('seguidores')
    .select('*', { count: 'exact', head: true })
    .eq('seguidor_id', userId)

  return { seguidores: seguidores || 0, seguindo: seguindo || 0 }
}

// Funções para Grupos
export const getGrupos = async (): Promise<Grupo[]> => {
  const { data, error } = await supabase
    .from('grupos')
    .select('*')
    .order('membros_count', { ascending: false })

  if (error) throw error
  return data || []
}

// Funções para Serviços
export const getServicos = async (): Promise<AnuncioServico[]> => {
  const { data, error } = await supabase
    .from('anuncios_servicos')
    .select(`
      *,
      autor:usuarios(*)
    `)
    .eq('status', 'ativo')
    .order('criado_em', { ascending: false })

  if (error) throw error
  return data || []
}

// Funções para Busca
export const searchPosts = async (query: string, limit = 20): Promise<Post[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      autor:usuarios(*)
    `)
    .or(`titulo.ilike.%${query}%,corpo.ilike.%${query}%`)
    .order('criado_em', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data || []
}

export const searchUsuarios = async (query: string, limit = 20): Promise<Usuario[]> => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .or(`nome.ilike.%${query}%,handle.ilike.%${query}%,bio.ilike.%${query}%`)
    .order('seguidores_count', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data || []
}