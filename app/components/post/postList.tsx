import SafeArea from '@comps/layout/safeArea'
import type { PostPreview } from '@type/post'
import PostSummary from './postSummary'

export interface PostListProp {
  list: PostPreview[]
}

export default function PostList({ list }: PostListProp) {
  return (
    <SafeArea className='grid'>
      {list.map(post => (
        <PostSummary key={post.slug} {...post} />
      ))}
    </SafeArea>
  )
}
