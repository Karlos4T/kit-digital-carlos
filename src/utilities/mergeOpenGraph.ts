import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

export const DEFAULT_DESCRIPTION =
  'Carlos García, desarrollador web y de apps. Convierto ideas en productos digitales reales: webs, aplicaciones móviles y soluciones a medida.'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: DEFAULT_DESCRIPTION,
  images: [
    {
      url: `${getServerSideURL()}/website-template-OG.webp`,
    },
  ],
  siteName: 'Carlos García Desarrollador',
  title: 'Carlos García Desarrollador',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
