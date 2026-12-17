import { Feed } from 'feed'
import { config, feedBase } from '../../config'
import { renderChangelog } from '../changelog'
import { renderSlug } from './map'
import { renderAllPost } from './reduce'

const author = {
  name: 'George Miao',
  email: 'gm@miao.dev',
  link: `https://${config.domain}`
}

const copyright = 'All rights reserved 2025, George Miao'

const postLink = (slug: string) => `https://${config.domain}/writing/${slug}`

const renderFeedPost = (slug: string) => {
  const link = postLink(slug)
  return renderSlug(slug, element => {
    const tag = element.localName
    if (tag !== 'a' && tag !== 'img') return
    const attr = tag === 'a' ? 'href' : 'src'
    const value = element.getAttribute(attr)
    if (!value || URL.canParse(value)) return

    const url = URL.parse(value, link)
    if (url) element.setAttribute(attr, url.href)
  })
}

export const postFeed = async () => {
  const feed = new Feed({ ...feedBase, author, copyright })

  feed.items = await renderAllPost(renderFeedPost).then(posts =>
    posts.map(({ excerpt, html, meta, slug }) => {
      const link = postLink(slug)

      return {
        title: meta.title,
        date: new Date(meta.created),
        link,
        author: [author],
        content: html,
        description: excerpt ?? undefined,
        copyright,
        guid: link,
        published: new Date(meta.created),
        category: meta.categories.map(cat => {
          return {
            name: cat
          }
        })
      }
    })
  )

  return feed
}

export const changlogFeed = async () => {
  const cl = await renderChangelog()
  const feed = new Feed({ ...feedBase, author, copyright })

  feed.items = cl.map(({ content, date, title }) => {
    const link = `https://${config.domain}/changelog`

    return { date: new Date(date), link, title, content, copyright, guid: link }
  })

  return feed
}
