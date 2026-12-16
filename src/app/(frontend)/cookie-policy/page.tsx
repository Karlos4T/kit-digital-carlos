import type { Metadata } from 'next'

import React from 'react'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import { cookiePolicyHtml } from './content'

/**
 * Política de cookies fija en código (texto legal facilitado por el cliente, LSSI-CE art. 22.2).
 * Esta ruta tiene prioridad sobre la página «cookie-policy» del CMS.
 */
export default function CookiePolicyPage() {
  return (
    <article className="pb-24">
      <div className="container py-24">
        <div
          className="max-w-3xl"
          dangerouslySetInnerHTML={{ __html: cookiePolicyHtml }}
        />
      </div>
    </article>
  )
}

const title = 'Política de Cookies | Carlos García Desarrollador'

export const metadata: Metadata = {
  title,
  openGraph: mergeOpenGraph({ title, url: '/cookie-policy' }),
}
