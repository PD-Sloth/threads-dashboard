import { NextRequest, NextResponse } from 'next/server'
import { fetchThreadsData } from '@/lib/fetchThreadsData'

export async function GET(request: NextRequest) {
  const token = request.cookies.get('threads_token')?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await fetchThreadsData(token)
    return NextResponse.json(result)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 400 })
  }
}
