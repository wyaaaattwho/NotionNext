import { render, screen, within } from '@testing-library/react'
import { LayoutIndex, LayoutPostList } from '@/themes/analog'

jest.mock('next/router', () => ({ useRouter: () => ({ asPath: '/' }) }))
jest.mock('@/components/NotionPage', () => () => null)
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/components/SmartLink', () => 'a')
jest.mock('@/lib/global', () => ({ useGlobal: () => ({}) }))
jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback) =>
    key === 'ANALOG_HERO_IMAGE' ? '/custom.webp' : fallback
}))

const posts = Array.from({ length: 9 }, (_, i) => ({
  id: String(i),
  slug: i === 1 ? 'article/RL' : `post-${i}`,
  href: `/post-${i}`,
  title: `Post ${i}`,
  pageCoverThumbnail: `/cover-${i}.webp`
}))

test('the front page and remaining list show each post once in reading order', () => {
  render(<LayoutIndex posts={posts} />)
  const front = screen.getByRole('region', { name: '精选文章' })
  expect(within(front).getAllByRole('article')).toHaveLength(7)
  const headlines = screen.getAllByRole('heading', { level: 3 })
  expect(
    headlines.map(h => within(h).getByRole('link').getAttribute('href'))
  ).toEqual(posts.map(post => post.href))
  expect(screen.getByAltText('Post 0')).toHaveAttribute('src', '/custom.webp')
  expect(screen.getByAltText('Post 1')).toHaveAttribute(
    'data-src',
    '/images/analog/reward.webp'
  )
})

test('ordinary lists use the article cover, not the homepage override', () => {
  render(
    <LayoutPostList
      posts={[posts[0], { ...posts[2], pageCoverThumbnail: '' }]}
    />
  )
  expect(screen.getByAltText('Post 0')).toHaveAttribute(
    'data-src',
    '/cover-0.webp'
  )
  expect(screen.getByAltText('Post 2')).toHaveAttribute(
    'data-src',
    '/images/analog/city-study-small.webp'
  )
})
