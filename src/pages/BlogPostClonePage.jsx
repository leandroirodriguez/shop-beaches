// One blog post on the practice site. The post itself lives in
// src/content/blog.js; see the block types described there.

import { Link, useParams } from 'react-router-dom'
import { PracticePage, Rise, Closing } from '../components/practice/kit'
import { WRAP, PHONE } from '../components/practice/tokens'
import { KLARA_URL } from '../klara.js'
import { APPOINTMENT_URL } from '../components/PracticeChrome'
import { postBySlug, BLOG_POSTS, postPath, postDate } from '../content/blog'

const COLUMN = 'max-w-[42rem]'
const BODY = 'text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-on-surface'

function Block({ block }) {
  if (block.p) return <p className={`${COLUMN} mt-6 ${BODY}`}>{block.p}</p>
  if (block.h) {
    return <h2 className={`${COLUMN} mt-12 md:mt-14 font-headline text-[1.5rem] md:text-[1.75rem] leading-[1.22] tracking-[-0.005em]`}>{block.h}</h2>
  }
  if (block.list) {
    return (
      <ul className={`${COLUMN} mt-6 space-y-3 ${BODY}`}>
        {block.list.map(item => (
          <li key={item.lead || item} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:size-1.5 before:rounded-full before:bg-secondary">
            {item.lead ? <><strong className="font-semibold">{item.lead}</strong> {item.text}</> : item}
          </li>
        ))}
      </ul>
    )
  }
  if (block.more) {
    return (
      <p className={`${COLUMN} mt-8`}>
        <Link to={block.href} className="group inline-flex items-baseline gap-3 py-2 text-primary">
          <span className="font-label text-[11px] tracking-[0.16em] uppercase text-secondary">Read</span>
          <span className="font-medium link-draw">{block.more}</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </Link>
      </p>
    )
  }
  if (block.link) {
    return (
      <p className={`${COLUMN} mt-12 pt-8 border-t border-outline-variant/60 ${BODY}`}>
        {block.book && `${block.book} `}
        <a href={APPOINTMENT_URL} className="text-primary underline underline-offset-4 decoration-primary/40">{block.link}</a>
        {block.after}
      </p>
    )
  }
  if (block.figure) {
    return (
      <Rise as="figure" className="mt-10 md:mt-14 -mx-5 md:mx-0 max-w-[52rem]">
        <div className={`grid gap-3 ${block.figure.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {block.figure.map(img => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto bg-surface-container" />
          ))}
        </div>
        {block.caption && <figcaption className="mt-3 px-5 md:px-0 text-sm text-on-surface-variant">{block.caption}</figcaption>}
      </Rise>
    )
  }
  if (block.close) {
    // The old site said "use the message widget on this page"; here that is
    // the Message us button, so the words open it directly.
    return (
      <p className={`${COLUMN} mt-12 pt-8 border-t border-outline-variant/60 ${BODY}`}>
        {block.close}{' '}
        <a href={PHONE.href} className="text-primary underline underline-offset-4 decoration-primary/40 whitespace-nowrap">{PHONE.label}</a>{' '}
        or{' '}
        <a href={KLARA_URL} data-klara="open" target="_blank" rel="noopener" className="text-primary underline underline-offset-4 decoration-primary/40">
          send us a secure message
        </a>
        {block.request ? <> and write “{block.request}”</> : '.'}
      </p>
    )
  }
  return null
}

function NotFound() {
  return (
    <section className={`${WRAP} py-20 md:py-28`}>
      <h1 className="font-headline text-[2.4rem] md:text-[3.5rem] leading-[1.04]">We couldn’t find that post</h1>
      <Link to="/blogclone" className="mt-8 inline-flex items-center gap-2 py-2 font-medium text-primary">
        <span aria-hidden="true">&larr;</span> All posts
      </Link>
    </section>
  )
}

export default function BlogPostClonePage() {
  const { slug } = useParams()
  const post = postBySlug(slug)
  if (!post) return <PracticePage><NotFound /></PracticePage>

  const date = postDate(post.date)
  const i = BLOG_POSTS.indexOf(post)
  const next = BLOG_POSTS[i + 1] || (i > 0 ? BLOG_POSTS[0] : null)

  return (
    <PracticePage>
      <article className={`${WRAP} pt-8 md:pt-14 pb-16 md:pb-24`}>
        <Link to="/blogclone" className="inline-flex items-center gap-2 py-2 font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant hover:text-primary transition-colors">
          <span aria-hidden="true">&larr;</span> Blog
        </Link>
        <header className="mt-6 md:mt-8 max-w-[52rem]">
          <p className="font-label text-[11px] tracking-[0.16em] uppercase text-secondary">
            {post.category}
            {date && <span className="text-on-surface-variant"> · <time dateTime={post.date}>{date}</time></span>}
          </p>
          <h1 className="hero-in mt-3 font-headline text-[2.2rem] md:text-[3.25rem] leading-[1.06] tracking-[-0.015em]">{post.title}</h1>
        </header>
        <div className="hero-in mt-8 md:mt-12 -mx-5 md:mx-0 max-w-[52rem] bg-surface-container" style={{ '--d': '120ms' }}>
          <img src={post.cover.src} alt={post.cover.alt} className="w-full h-auto" />
        </div>
        <div className="mt-4 md:mt-6">
          {post.body.map((block, n) => <Block key={n} block={block} />)}
        </div>
        {post.provider && (
          <Link to={post.provider.href} className={`mt-8 inline-flex items-center gap-2 py-2 font-medium text-primary`}>
            <span className="link-draw">More about {post.provider.name}</span> <span aria-hidden="true">&rarr;</span>
          </Link>
        )}
      </article>

      {next && next !== post && (
        <section className="border-t border-outline-variant/60">
          <Link to={postPath(next.slug)} className={`group ${WRAP} py-10 md:py-14 flex items-center justify-between gap-6`}>
            <span>
              <span className="block font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">Next post</span>
              <span className="mt-2 block font-headline text-[1.4rem] md:text-[1.75rem] leading-[1.2]"><span className="link-draw">{next.title}</span></span>
            </span>
            <span aria-hidden="true" className="text-primary text-2xl transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </section>
      )}

      <Closing title="Ready to book a visit?" />
    </PracticePage>
  )
}
