import LazyImage from '@/components/LazyImage'
import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { AdSlot } from '@/components/GoogleAdsense'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import {
  IconMenu2,
  IconMoon,
  IconSearch,
  IconSun,
  IconX
} from '@tabler/icons-react'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import CONFIG from './config'
import { Style } from './style'
import useAnalogMotion from './useMotion'
import { NEWSREADER_LATIN_PRELOAD, StyleFonts } from '../impression/fonts'
import { Bookplate, Emblem } from './Prints'

const Comment = dynamic(() => import('@/components/Comment'), { ssr: false })
const ShareBar = dynamic(() => import('@/components/ShareBar'), { ssr: false })
const ProfilePage = dynamic(() => import('./Profile'))
const ArticleLock = dynamic(() => import('../simple/components/ArticleLock'), {
  ssr: false
})
const AlgoliaSearchModal = dynamic(
  () => import('@/components/AlgoliaSearchModal'),
  { ssr: false }
)

function Arrow({ diagonal = false }) {
  return (
    <span aria-hidden='true' className='an-arrow'>
      {diagonal ? '↗' : '→'}
    </span>
  )
}

function MenuEntry({ item }) {
  const children = item.subMenus?.filter(child => child.show !== false) || []
  if (children.length) {
    return (
      <details className='an-menu-group'>
        <summary>
          {item.name || item.title} <span aria-hidden='true'>⌄</span>
        </summary>
        <div className='an-submenu'>
          {children.map((child, i) => (
            <MenuEntry key={child.id || i} item={child} />
          ))}
        </div>
      </details>
    )
  }
  return (
    <SmartLink href={item.href || '/'} target={item.target || '_self'}>
      {item.name || item.title}
    </SmartLink>
  )
}

const LayoutBase = props => {
  const { children, customMenu, customNav, slotTop } = props
  const router = useRouter()
  const { isDarkMode, toggleDarkMode } = useGlobal()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const searchModal = useRef(null)
  const root = useRef(null)
  const author = siteConfig('AUTHOR', 'wyaaaattwho')
  const home = router.pathname === '/'
  const menu =
    siteConfig('CUSTOM_MENU') && customMenu?.length
      ? customMenu
      : customNav || []

  useAnalogMotion(root, router.asPath)

  useEffect(() => {
    setMenuOpen(false)
    root.current
      ?.querySelectorAll('details[open]')
      .forEach(el => el.removeAttribute('open'))
  }, [router.asPath])

  return (
    <div id='theme-analog' ref={root}>
      <Head>
        <link
          rel='preload'
          href={NEWSREADER_LATIN_PRELOAD}
          as='font'
          type='font/woff2'
          crossOrigin='anonymous'
        />
      </Head>
      <StyleFonts />
      <Style />
      <div className='an-reading-progress' aria-hidden='true' />
      <a className='an-skip' href='#an-main'>
        跳至正文
      </a>
      <header
        className={`an-header${home ? ' an-masthead' : ''}`}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false)
        }}
        onKeyDown={e => {
          if (menuOpen && e.key === 'Escape') {
            setMenuOpen(false)
            menuButton.current.focus()
          }
        }}
      >
        <div className='an-bar an-shell'>
          <div className='an-tools'>
            <button
              ref={menuButton}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? '关闭菜单' : '菜单'}
              aria-controls='an-navigation'
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <IconX /> : <IconMenu2 />}
            </button>
            <nav id='an-navigation' aria-label='主导航' hidden={!menuOpen}>
              <SmartLink href='/' aria-current={home ? 'page' : undefined}>
                首页
              </SmartLink>
              {menu
                .filter(item => item.show !== false)
                .map((item, i) => (
                  <MenuEntry key={item.id || i} item={item} />
                ))}
              <SmartLink href='/archive'>文章归档</SmartLink>
              <SmartLink href='/tag'>标签</SmartLink>
            </nav>
            <SmartLink
              aria-label='搜索'
              href='/search'
              onClick={e => {
                setMenuOpen(false)
                if (siteConfig('ALGOLIA_APP_ID') && searchModal.current) {
                  e.preventDefault()
                  searchModal.current.openSearch()
                }
              }}
            >
              <IconSearch size={21} />
            </SmartLink>
            <SmartLink className='an-shortcut' href='/archive'>
              文章归档
            </SmartLink>
            <SmartLink className='an-shortcut' href='/tag'>
              标签
            </SmartLink>
          </div>
          <SmartLink
            className='an-brand'
            href='/'
            aria-label={`${author} 首页`}
          >
            <Emblem className='an-mark' />
            {!home && <span>{author}</span>}
          </SmartLink>
          <div className='an-tools'>
            <button
              onClick={toggleDarkMode}
              aria-label={isDarkMode ? '切换至日间模式' : '切换至夜间模式'}
            >
              {isDarkMode ? <IconSun size={21} /> : <IconMoon size={21} />}
            </button>
            <SmartLink className='an-about' href='/about'>
              About Me
            </SmartLink>
          </div>
        </div>
      </header>
      <main id='an-main' tabIndex={-1}>
        {slotTop}
        {children}
      </main>
      <footer className='an-footer an-shell'>
        <SmartLink className='an-footer-signature' href='/'>
          <Emblem className='an-mark' />
          {author}
        </SmartLink>
        <div className='an-footer-bottom'>
          <span>
            © {siteConfig('SINCE')} — {new Date().getFullYear()} {author}
          </span>
          <div>
            <SmartLink href='/archive'>归档</SmartLink>
            <SmartLink href='/tag'>标签</SmartLink>
            {siteConfig('ENABLE_RSS') && <a href='/rss/feed.xml'>RSS ↗</a>}
          </div>
          <span>
            Powered by{' '}
            <a
              href='https://github.com/notionnext-org/NotionNext'
              target='_blank'
              rel='noreferrer'
            >
              NotionNext
            </a>
          </span>
        </div>
        {siteConfig('BEI_AN') && (
          <a className='an-filing' href={siteConfig('BEI_AN_LINK')}>
            {siteConfig('BEI_AN')}
          </a>
        )}
        {siteConfig('BEI_AN_GONGAN') && (
          <p className='an-filing'>{siteConfig('BEI_AN_GONGAN')}</p>
        )}
        {siteConfig('ANALYTICS_BUSUANZI_ENABLE') && (
          <div className='an-meta an-stats'>
            <span className='hidden busuanzi_container_site_pv'>
              访问量 <span className='busuanzi_value_site_pv' />
            </span>
            <span className='hidden busuanzi_container_site_uv'>
              访客 <span className='busuanzi_value_site_uv' />
            </span>
          </div>
        )}
      </footer>
      <AlgoliaSearchModal cRef={searchModal} {...props} />
    </div>
  )
}

function Nameplate({ siteInfo }) {
  const motto =
    siteConfig('ANALOG_TITLE', CONFIG.ANALOG_TITLE) ||
    siteInfo?.description ||
    siteConfig('BIO', '')
  return (
    <div className='an-nameplate'>
      <h1>{siteInfo?.title || siteConfig('AUTHOR')}</h1>
      {motto && (
        <a className='an-motto' href='#an-journal'>
          <Bookplate />
          <span>{motto}</span>
          <Bookplate />
        </a>
      )}
    </div>
  )
}

function PostMeta({ post }) {
  return (
    <div className='an-meta'>
      {post.category && (
        <SmartLink
          href={`/category/${encodeURIComponent(post.category)}`}
          className='an-category'
        >
          {post.category}
        </SmartLink>
      )}
      <span>
        {post.date?.start_date || post.publishDay || post.createdTime || ''}
      </span>
      {post.password && <span aria-label='需要密码'>⌑</span>}
    </div>
  )
}

function PostTags({ post }) {
  if (!post.tags?.length) return null
  return (
    <div className='an-tags'>
      {post.tags.slice(0, 3).map(tag => (
        <SmartLink key={tag} href={`/tag/${encodeURIComponent(tag)}`}>
          {tag}
        </SmartLink>
      ))}
    </div>
  )
}

function PostCard({ post, variant = 'list' }) {
  const lead = variant === 'lead'
  const art = CONFIG.ANALOG_ILLUSTRATIONS[post.slug]
  const fallback = '/images/analog/city-study-small.webp'
  const cover =
    (lead && siteConfig('ANALOG_HERO_IMAGE', CONFIG.ANALOG_HERO_IMAGE)) ||
    (art && `/images/analog/${art}`) ||
    post.pageCoverThumbnail ||
    post.pageCover ||
    fallback
  return (
    <article
      className={`an-post an-${variant}`}
      data-reveal={variant === 'list' || undefined}
    >
      <SmartLink
        href={post.href}
        className='an-post-cover'
        aria-label={`阅读：${post.title}`}
      >
        <LazyImage
          key={cover}
          src={cover}
          fallbackSrc={fallback}
          alt={post.title}
          width={lead ? 1280 : 640}
          priority={lead}
          className='an-cover-image'
        />
      </SmartLink>
      <div className='an-post-copy'>
        <h3>
          <SmartLink href={post.href}>{post.title}</SmartLink>
        </h3>
        {(lead || variant === 'list') && post.summary && (
          <p className='an-summary'>{post.summary}</p>
        )}
        <PostMeta post={post} />
        {variant === 'list' && <PostTags post={post} />}
      </div>
    </article>
  )
}

function FrontPage({ posts }) {
  return (
    <section className='an-front' aria-label='精选文章'>
      <PostCard post={posts[0]} variant='lead' />
      {posts.length > 1 && (
        <div className='an-secondary'>
          {posts.slice(1, 3).map(post => (
            <PostCard key={post.id} post={post} variant='feature' />
          ))}
        </div>
      )}
      {posts.length > 3 && (
        <div className='an-rail'>
          {posts.slice(3).map(post => (
            <PostCard key={post.id} post={post} variant='brief' />
          ))}
        </div>
      )}
    </section>
  )
}

function Pagination({ page = 1, postCount = 0, NOTION_CONFIG }) {
  const router = useRouter()
  const pageSize = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const total = Math.ceil(postCount / pageSize)
  const current = Number(page)
  const prefix = router.asPath
    .split('?')[0]
    .replace(/\.html$/, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const href = n => ({
    pathname: n === 1 ? `${prefix}/` : `${prefix}/page/${n}`,
    query: router.query.s ? { s: router.query.s } : {}
  })
  if (total <= 1) return null
  return (
    <nav className='an-pagination' aria-label='文章分页'>
      {current > 1 ? (
        <SmartLink href={href(current - 1)}>← 上一页</SmartLink>
      ) : (
        <span />
      )}
      <span>
        {current} / {total}
      </span>
      {current < total ? (
        <SmartLink href={href(current + 1)}>下一页 →</SmartLink>
      ) : (
        <span />
      )}
    </nav>
  )
}

function Journal({ featured = false, ...props }) {
  const {
    posts = [],
    category,
    tag,
    keyword,
    NOTION_CONFIG,
    categoryOptions = []
  } = props
  const [visiblePages, setVisiblePages] = useState(1)
  const router = useRouter()
  useEffect(() => setVisiblePages(1), [router.asPath])
  const scroll =
    siteConfig('POST_LIST_STYLE', 'page', NOTION_CONFIG) === 'scroll'
  const pageSize = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const visible = scroll ? posts.slice(0, visiblePages * pageSize) : posts
  const front = featured ? visible.slice(0, 7) : []
  const remaining = visible.slice(front.length)
  const headline = keyword
    ? `关于「${keyword}」`
    : category || tag || 'Research notes'
  return (
    <section id='an-journal' className='an-journal an-shell'>
      {front.length > 0 && <FrontPage posts={front} />}
      {featured && props.notice?.blockMap && (
        <aside className='an-notice'>
          <details>
            <summary>
              最新动态 <span aria-hidden='true'>＋</span>
            </summary>
            <NotionPage post={props.notice} />
          </details>
        </aside>
      )}
      <div className='an-section-heading'>
        <h2>{headline}</h2>
        <SmartLink href='/archive' className='an-text-link'>
          所有文章 <Arrow diagonal />
        </SmartLink>
      </div>
      {categoryOptions.length > 0 && (
        <nav className='an-categories' aria-label='文章分类'>
          <SmartLink
            href='/'
            aria-current={!category && !tag && !keyword ? 'page' : undefined}
          >
            全部
          </SmartLink>
          {categoryOptions.map(item => (
            <SmartLink
              key={item.name}
              href={`/category/${encodeURIComponent(item.name)}`}
              aria-current={category === item.name ? 'page' : undefined}
            >
              {item.name}
              <small>{item.count}</small>
            </SmartLink>
          ))}
        </nav>
      )}
      <div id='posts-wrapper'>
        <div className='an-post-grid'>
          {remaining.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        {!visible.length && (
          <div className='an-empty'>
            <Emblem className='an-empty-flower' />
            <p>
              {keyword ? '没有找到相关文章，请尝试其他关键词。' : '暂无文章。'}
            </p>
          </div>
        )}
      </div>
      {scroll ? (
        visible.length < posts.length && (
          <button
            className='an-load-more'
            onClick={() => setVisiblePages(n => n + 1)}
          >
            加载更多 <Arrow />
          </button>
        )
      ) : (
        <Pagination {...props} />
      )}
      <AdSlot type='native' />
    </section>
  )
}

const LayoutIndex = props => (
  <>
    <Nameplate siteInfo={props.siteInfo} />
    <Journal {...props} featured />
  </>
)
const LayoutPostList = props => <Journal {...props} />

const LayoutSearch = props => {
  const router = useRouter()
  const [value, setValue] = useState(props.keyword || '')
  useEffect(() => setValue(props.keyword || ''), [props.keyword])
  return (
    <>
      <div className='an-search an-shell'>
        <p className='an-eyebrow'>SEARCH</p>
        <h1>搜索文章</h1>
        <form
          role='search'
          onSubmit={e => {
            e.preventDefault()
            if (value.trim())
              router.push(`/search/${encodeURIComponent(value.trim())}`)
          }}
        >
          <label className='sr-only' htmlFor='an-search-input'>
            搜索文章
          </label>
          <input
            id='an-search-input'
            type='search'
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder='输入关键词，按下回车…'
          />
          <button type='submit' aria-label='搜索'>
            搜索 <Arrow />
          </button>
        </form>
      </div>
      <Journal {...props} />
    </>
  )
}

const LayoutArchive = ({ archivePosts = {} }) => (
  <section className='an-archive an-shell'>
    <p className='an-eyebrow'>ARCHIVE</p>
    <h1>文章归档</h1>
    {Object.entries(archivePosts).map(([period, posts]) => (
      <div key={period} id={period} className='an-archive-group' data-reveal>
        <h2>
          {period}
          <small>{posts.length} 篇</small>
        </h2>
        <div>
          {posts.map(post => (
            <SmartLink key={post.id} href={post.href}>
              <time>{post.date?.start_date || post.publishDay}</time>
              <span>{post.title}</span>
              <Arrow diagonal />
            </SmartLink>
          ))}
        </div>
      </div>
    ))}
  </section>
)

function Taxonomy({ items = [], type, title, eyebrow }) {
  return (
    <section className='an-taxonomy an-shell'>
      <p className='an-eyebrow'>{eyebrow}</p>
      <h1>{title}</h1>
      <div className='an-taxonomy-grid'>
        {items.map((item, i) => (
          <SmartLink
            key={item.name}
            href={`/${type}/${encodeURIComponent(item.name)}`}
            data-reveal
          >
            <span className='an-taxonomy-number'>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h2>{item.name}</h2>
            <span>
              {item.count || 0} 篇文章 <Arrow diagonal />
            </span>
          </SmartLink>
        ))}
      </div>
    </section>
  )
}
const LayoutCategoryIndex = props => (
  <Taxonomy
    items={props.categoryOptions}
    type='category'
    title='文章分类'
    eyebrow='CATEGORIES'
  />
)
const LayoutTagIndex = props => (
  <Taxonomy
    items={props.tagOptions}
    type='tag'
    title='文章标签'
    eyebrow='TAGS'
  />
)

const LayoutSlug = props => {
  const { post, lock, validPassword, prev, next, recommendPosts = [] } = props
  const { fullWidth } = useGlobal()
  if (lock)
    return (
      <div className='an-shell'>
        <ArticleLock validPassword={validPassword} />
      </div>
    )
  if (!post)
    return (
      <div className='an-empty an-shell' role='status'>
        正在加载文章…
      </div>
    )
  if (post.type === 'Page' && post.slug === 'about' && post.blockMap?.block) {
    return (
      <>
        <ProfilePage post={post} />
        <div className='an-shell an-profile-comments'>
          <Comment frontMatter={post} />
        </div>
      </>
    )
  }
  return (
    <article
      className={`an-article an-shell${post.type === 'Page' ? ' an-page' : ''}${post.type === 'Page' && post.slug === 'about' ? ' an-profile' : ''}${fullWidth ? ' an-article-wide' : ''}`}
      data-page-type={post.type}
    >
      <header className='an-article-header'>
        <SmartLink href='/' className='an-back'>
          ← 返回首页
        </SmartLink>
        {post.type === 'Post' && <PostMeta post={post} />}
        <h1>{post.title}</h1>
        {post.type === 'Post' && post.summary && <p>{post.summary}</p>}
        {post.type === 'Post' && <PostTags post={post} />}
      </header>
      <div id='article-wrapper'>
        <NotionPage post={post} />
      </div>
      {post.type === 'Post' && (
        <>
          <ShareBar post={post} />
          <AdSlot type='in-article' />
        </>
      )}
      {post.type === 'Post' && (
        <>
          <nav className='an-adjacent' aria-label='前后文章'>
            <div>
              {prev && (
                <SmartLink href={prev.href}>
                  <small>上一篇</small>
                  {prev.title}
                </SmartLink>
              )}
            </div>
            <div>
              {next && (
                <SmartLink href={next.href}>
                  <small>下一篇</small>
                  {next.title}
                </SmartLink>
              )}
            </div>
          </nav>
          {recommendPosts.length > 0 && (
            <section className='an-recommend'>
              <p className='an-eyebrow'>RELATED ARTICLES</p>
              <h2>相关文章</h2>
              <div className='an-post-grid'>
                {recommendPosts.slice(0, 3).map(p => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
      <Comment frontMatter={post} />
    </article>
  )
}

const Layout404 = props =>
  props.post ? (
    <LayoutSlug {...props} />
  ) : (
    <section className='an-empty an-shell'>
      <Emblem className='an-empty-flower' />
      <p className='an-eyebrow'>404 / NOT FOUND</p>
      <h1>页面不存在</h1>
      <SmartLink href='/' className='an-text-link'>
        回到首页 <Arrow />
      </SmartLink>
    </section>
  )

export {
  LayoutBase,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutArchive,
  LayoutCategoryIndex,
  LayoutTagIndex,
  LayoutSlug,
  Layout404,
  CONFIG as THEME_CONFIG
}
