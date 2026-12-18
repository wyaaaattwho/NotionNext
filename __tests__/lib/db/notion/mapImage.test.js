import { mapImgUrl } from '@/lib/db/notion/mapImage'

jest.mock('@/blog.config', () => ({ NOTION_HOST: 'https://notion.example' }))
jest.mock('@/lib/config', () => ({ siteConfig: () => 1080 }))

const block = { type: 'image', id: 'figure' }

describe('Notion image URLs', () => {
  it('loads the original GIF rather than the frame-limited image preview', () => {
    const src = mapImgUrl('attachment:abc:demo.gif', block, 'block', false)
    expect(src).toBe(
      'https://notion.example/signed/attachment%3Aabc%3Ademo.gif?table=block&id=figure&t=figure'
    )
  })

  it('resolves file CDN GIFs without retaining expiring query parameters', () => {
    const src = mapImgUrl(
      'https://file.notion.com/f/f/space/abc/demo%20one.GIF?expirationTimestamp=1',
      block
    )
    expect(src).toBe(
      'https://notion.example/signed/attachment%3Aabc%3Ademo%20one.GIF?table=block&id=figure&t=figure'
    )
  })

  it('keeps static attachments and externally hosted GIFs on their existing routes', () => {
    expect(mapImgUrl('attachment:abc:demo.gif.png', block)).toBe(
      'https://notion.example/image/attachment%3Aabc%3Ademo.gif.png?table=block&id=figure&t=figure'
    )
    expect(mapImgUrl('https://example.org/demo.gif', block)).toBe(
      'https://example.org/demo.gif?t=figure'
    )
  })
})
