import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import type { Metadata } from 'next'
import { supabase } from '@/lib/supabase'
import ProjetoLuxury from './ProjetoLuxury'
import type { Projeto, Unidade, AtualizacaoObra, Testemunho } from '@/types/database'

interface Props { params: Promise<{ slug: string }> }
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { data } = await supabase.from('projetos').select('nome,subtitulo,imagem').eq('slug', slug).single()
  if (!data) return { title: 'Projeto não encontrado' }
  // As capas originais pesam até 3,5 MB e o WhatsApp ignora-as: a partilha usa a versão reduzida pelo próprio site.
  // URL absoluto do próprio site (o metadataBase pode apontar para um domínio ainda não ligado)
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'painel-tematico.vercel.app'
  const capa = data.imagem ? `https://${host}/_next/image?url=${encodeURIComponent(data.imagem)}&w=1200&q=75` : null
  return {
    title: data.nome, // o layout acrescenta "| Painel Temático"
    description: data.subtitulo ?? undefined,
    openGraph: { images: capa ? [{ url: capa }] : [] },
  }
}

export default async function ProjetoPage({ params }: Props) {
  const { slug } = await params
  const { data } = await supabase.from('projetos').select('*').eq('slug', slug).single()
  if (!data) notFound()
  const projeto = data as Projeto

  const [
    { data: unidadesData },
    { data: atualizacoesData },
    { data: testemunhosData },
  ] = await Promise.all([
    supabase.from('unidades').select('*').eq('projeto_id', projeto.id).order('ordem'),
    supabase.from('atualizacoes_obra').select('*').eq('projeto_id', projeto.id).eq('publicado', true).order('data_atualizacao', { ascending: false }).order('percentagem_conclusao', { ascending: false }).limit(12),
    supabase.from('testemunhos').select('*').eq('projeto_id', projeto.id).eq('publicado', true).order('ordem').limit(6),
  ])

  return (
    <ProjetoLuxury
      projeto={projeto}
      unidades={(unidadesData ?? []) as Unidade[]}
      atualizacoes={(atualizacoesData ?? []) as AtualizacaoObra[]}
      testemunhos={(testemunhosData ?? []) as Testemunho[]}
    />
  )
}
