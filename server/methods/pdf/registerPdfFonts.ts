import { Font } from '@react-pdf/renderer'
import geist400 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-400-normal.woff'
import geist500 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-500-normal.woff'
import geist600 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-600-normal.woff'
import geistExtended400 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-ext-400-normal.woff'
import geistExtended500 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-ext-500-normal.woff'
import geistExtended600 from 'bytes:../../../node_modules/@fontsource/geist/files/geist-latin-ext-600-normal.woff'

// Registers Geist for react-pdf. The fonts are inlined into the server bundle
// (`bytes:`) and handed over as data URLs: the deployed function has no
// node_modules of @fontsource to read them from. Letters like "ć" are in a
// file of their own, the second family of every font stack.
export default function registerPdfFonts() {
  const register = (family: string, files: [number, Uint8Array][]) =>
    Font.register({
      family,
      fonts: files.map(([fontWeight, bytes]) => ({
        src: `data:font/woff;base64,${Buffer.from(bytes).toString('base64')}`,
        fontWeight
      }))
    })

  register('Geist', [
    [400, geist400],
    [500, geist500],
    [600, geist600]
  ])
  register('Geist Extended', [
    [400, geistExtended400],
    [500, geistExtended500],
    [600, geistExtended600]
  ])
  Font.registerHyphenationCallback((word) => [word])
}
