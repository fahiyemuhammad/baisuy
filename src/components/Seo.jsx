import { seo } from '../data/seo.js'

// React 19 hoists <title> and <meta> rendered anywhere in the tree into <head>.
export default function Seo({ path, noindex = false }) {
  const page = seo[path] ?? seo['/']
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}
