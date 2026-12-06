import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html'
import { type PropsWithChildren } from 'react'
import { tamaguiConfig } from '../../tamagui.config'

const SITE = 'https://tradewren-home-services-app.vercel.app'
const description = 'Tradewren is a booking app for home-services companies: upfront prices, time windows, checkout, live tracking and a staff mode for your team. iOS, Android and web from one codebase.'

/** Web-only root HTML used for static rendering (runs in Node). */
export default function Root({ children }: PropsWithChildren) {
  const { headNodes, bodyNodes, htmlAttributes, bodyAttributes } = useServerDocumentContext()
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#FFF8EE" />
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Tradewren" />
        <meta property="og:title" content="Tradewren: booking app for home-services companies" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: 'body{background:#FFF8EE}' }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        <TamaguiPageStyles />
        {bodyNodes}
      </body>
    </html>
  )
}

/**
 * Rendered after the page, so it runs once the page's components have generated their atomic
 * styles; writes them into the static HTML so the first paint is already styled.
 */
function TamaguiPageStyles() {
  return <style id="tamagui-page" dangerouslySetInnerHTML={{ __html: tamaguiConfig.getNewCSS() }} />
}
