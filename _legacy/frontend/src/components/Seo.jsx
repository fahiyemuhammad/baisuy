import { pages } from '../data/pages.js'

// React 19 hoists <title> and <meta> rendered in components into <head>.
export default function Seo({ path }) {
  const page = pages[path]
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
    </>
  )
}
