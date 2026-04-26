import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { mockAnalysis } from '@/lib/mockData'
import { fetchThreadsData } from '@/lib/fetchThreadsData'
import PostsClient from './client'

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { demo } = await searchParams

  if (demo === 'true') {
    return <PostsClient posts={mockAnalysis.posts} />
  }

  const cookieStore = await cookies()
  const token = cookieStore.get('threads_token')?.value
  if (!token) redirect('/')

  try {
    const { analysis } = await fetchThreadsData(token)
    return <PostsClient posts={analysis.posts} />
  } catch {
    redirect('/?error=fetch_failed')
  }
}
