// Blog list for the practice site. Posts come from src/content/blog.js.
// The newest post leads, picture beside it; the rest follow in a grid.

import { Link } from 'react-router-dom'
import { PracticePage, PageHero, Rise, Closing } from '../components/practice/kit'
import { WRAP } from '../components/practice/tokens'
import { BLOG_POSTS, postPath, postDate } from '../content/blog'

function Meta({ post, className = '' }) {
  const date = postDate(post.date)
  return (
    <p className={`font-label text-[11px] tracking-[0.16em] uppercase text-secondary ${className}`}>
      {post.category}
      {date && <span className="text-on-surface-variant"> · <time dateTime={post.date}>{date}</time></span>}
    </p>
  )
}

function Lead({ post }) {
  return (
    <Rise as="article" className="group grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 md:gap-12 md:items-center">
      <Link to={postPath(post.slug)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden -mx-5 md:mx-0 bg-surface-container aspect-[3/2]">
        <img src={post.cover.src} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
      </Link>
      <div>
        <Meta post={post} />
        <h2 className="mt-3 font-headline text-[1.9rem] md:text-[2.5rem] leading-[1.12] tracking-[-0.01em]">
          <Link to={postPath(post.slug)} className="link-draw">{post.title}</Link>
        </h2>
        <p className="mt-4 text-on-surface-variant leading-relaxed">{post.excerpt}</p>
        <Link to={postPath(post.slug)} className="mt-5 inline-flex items-center gap-2 py-2 font-medium text-primary">
          Read the post <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </Rise>
  )
}

function Card({ post, delay }) {
  return (
    <Rise as="article" delay={delay} className="group">
      <Link to={postPath(post.slug)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden bg-surface-container aspect-[3/2]">
        <img src={post.cover.src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
      </Link>
      <Meta post={post} className="mt-5" />
      <h2 className="mt-2 font-headline text-[1.5rem] leading-[1.18]">
        <Link to={postPath(post.slug)} className="link-draw">{post.title}</Link>
      </h2>
      <p className="mt-3 text-on-surface-variant leading-relaxed">{post.excerpt}</p>
    </Rise>
  )
}

export default function BlogClonePage() {
  const [lead, ...rest] = BLOG_POSTS
  return (
    <PracticePage>
      <PageHero
        title="From our practice"
        lede="News from Beaches OBGYN, and answers to the questions our patients ask us most."
      />
      <section className={`${WRAP} py-12 md:py-16`}>
        {lead && <Lead post={lead} />}
        {rest.length > 0 && (
          <div className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-outline-variant/60 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
            {rest.map((post, i) => <Card key={post.slug} post={post} delay={(i % 3) * 80} />)}
          </div>
        )}
      </section>
      <Closing title="Questions about your care?">
        Our physicians and nurse practitioners are glad to talk them through with you.
      </Closing>
    </PracticePage>
  )
}
