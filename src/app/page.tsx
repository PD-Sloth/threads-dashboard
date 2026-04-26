import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { error } = await searchParams
  if (!error) {
    const cookieStore = await cookies()
    if (cookieStore.get('threads_token')?.value) redirect('/dashboard')
  }
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        <div className="space-y-2">
          <div className="text-5xl font-bold tracking-tight">@nalysis</div>
          <p className="text-zinc-400 text-lg">내 Threads 게시글 성과를 한눈에</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            { icon: '📊', text: '키워드별 성과 분석' },
            { icon: '📋', text: '전체 게시글 비교' },
            { icon: '⏰', text: '최적 게시 시간대' },
            { icon: '🔗', text: '분석 결과 공유' },
          ].map((f) => (
            <div key={f.text} className="bg-zinc-900 rounded-xl p-3 flex items-center gap-2">
              <span>{f.icon}</span>
              <span className="text-zinc-300">{f.text}</span>
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400">
            {error === 'fetch_failed' && '데이터를 불러오지 못했어요. 다시 로그인해주세요.'}
            {error === 'token_failed' && '로그인에 실패했어요. 다시 시도해주세요.'}
            {error === 'auth_failed' && '인증에 실패했어요. 다시 시도해주세요.'}
            {!['fetch_failed', 'token_failed', 'auth_failed'].includes(error as string) && '오류가 발생했어요. 다시 시도해주세요.'}
          </div>
        )}

        <div className="space-y-3">
          <a
            href="/api/auth/login"
            className="block w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-zinc-200 transition text-center"
          >
            Threads로 시작하기
          </a>
          <Link
            href="/dashboard?demo=true"
            className="block w-full border border-zinc-700 text-zinc-300 font-medium py-3 rounded-xl hover:border-zinc-500 transition"
          >
            데모 보기
          </Link>
        </div>

        <p className="text-zinc-600 text-xs">
          Threads 계정 권한만 요청합니다. 데이터는 저장되지 않습니다.
        </p>
      </div>
    </main>
  )
}
