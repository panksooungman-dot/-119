'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { adminLogin } from '@/app/(admin)/admin/login/actions'
import { Lock, Building2, ArrowLeft, Home } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const result = await adminLogin(formData)
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      {/* 상단 뒤로가기 / 홈으로 */}
      <div className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full font-bold transition-colors"
        >
          <ArrowLeft size={15} />
          뒤로가기
        </button>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full font-bold transition-colors"
        >
          <Home size={15} />
          홈으로
        </Link>
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Building2 size={28} className="text-white" />
          </div>
          <h1 className="text-xl font-black text-white">경기금속.철거</h1>
          <p className="text-gray-400 text-sm mt-1">관리자 페이지</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-3xl p-8 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2">비밀번호</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="password"
                name="password"
                required
                placeholder="관리자 비밀번호 입력"
                className="w-full bg-gray-800 border-2 border-gray-700 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-xs font-bold text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-3 rounded-xl text-sm transition-all"
          >
            {loading ? '확인 중...' : '로그인'}
          </button>
        </form>
      </div>
    </div>
  )
}
