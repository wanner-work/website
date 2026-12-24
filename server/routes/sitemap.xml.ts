import { defineHandler } from 'nitro'
import renderSitemap from '../methods/meta/renderSitemap'

export default defineHandler(
  () =>
    new Response(renderSitemap(new Date()), {
      headers: { 'content-type': 'application/xml; charset=utf-8' }
    })
)
