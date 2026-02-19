'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { adminLogout, changeAdminPassword } from '@/app/(admin)/admin/login/actions'

import { useInquiry } from '@/state/inquiry'
import type { InquirySimple, InquiryStatus } from '@/state/inquiry'
import {
  Phone,
  MapPin,
  FileText,
  Trash2,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  Building2,
  LogOut,
  KeyRound,
  X,
  Home,
  ArrowLeft,
} from 'lucide-react'

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: '신규',
  reviewing: '검토중',
  done: '완료',
}

const STATUS_COLOR: Record<InquiryStatus, string> = {
  new: 'bg-orange-100 text-orange-700',
  reviewing: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
}

const STATUS_ICON: Record<InquiryStatus, React.ReactNode> = {
  new: <AlertCircle size={12} />,
  reviewing: <Clock size={12} />,
  done: <CheckCircle2 size={12} />,
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function AdminPage({ initialInquiries }: { initialInquiries: InquirySimple[] }) {
  const router = useRouter()
  const { inquiries: stateInquiries, isLoading, actions } = useInquiry((s) => ({
    inquiries: s.inquiries,
    isLoading: s.isLoading,
    actions: s.actions,
  }))
  const inquiries = stateInquiries.length > 0 ? stateInquiries : initialInquiries
  const [filter, setFilter] = useState<InquiryStatus | 'all'>('all')
  const [selected, setSelected] = useState<InquirySimple | null>(null)
  const [showPwModal, setShowPwModal] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)

  const refresh = useCallback(async () => {
    await actions.load()
  }, [actions])

  useEffect(() => {
    const interval = setInterval(refresh, 30000)
    return () => clearInterval(interval)
  }, [refresh])

  const handleStatusChange = async (id: number, status: InquiryStatus) => {
    await actions.updateStatus(id, status)
    if (selected?.id === id) setSelected((prev) => prev ? { ...prev, status } : null)
  }

  const handlePasswordChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setPwLoading(true)
    setPwError('')
    const formData = new FormData()
    formData.set('current', pwForm.current)
    formData.set('next', pwForm.next)
    formData.set('confirm', pwForm.confirm)
    const result = await changeAdminPassword(formData)
    setPwLoading(false)
    if (result?.error) {
      setPwError(result.error)
    } else {
      setPwSuccess(true)
      setPwForm({ current: '', next: '', confirm: '' })
      setTimeout(() => {
        setShowPwModal(false)
        setPwSuccess(false)
      }, 1500)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('이 문의를 삭제하시겠습니까?')) return
    await actions.remove(id)
    if (selected?.id === id) setSelected(null)
  }

  const filtered = filter === 'all' ? inquiries : inquiries.filter((i) => i.status === filter)

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === 'new').length,
    reviewing: inquiries.filter((i) => i.status === 'reviewing').length,
    done: inquiries.filter((i) => i.status === 'done').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-3">
        {/* 첫째 줄: 뒤로가기 / 홈으로 */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full transition-colors font-bold"
          >
            <ArrowLeft size={15} />
            뒤로가기
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full transition-colors font-bold"
          >
            <Home size={15} />
            홈으로
          </Link>
        </div>
        {/* 둘째 줄: 타이틀 / 액션 버튼 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 size={20} className="text-orange-400" />
            <div>
              <h1 className="text-sm font-black">경기금속.철거 관리자</h1>
              <p className="text-xs text-gray-400">문의 관리 대시보드</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={refresh}
              disabled={isLoading}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
              새로고침
            </button>
            <button
              onClick={() => { setShowPwModal(true); setPwError(''); setPwSuccess(false) }}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <KeyRound size={13} />
              비밀번호 변경
            </button>
            <form action={adminLogout}>
              <button
                type="submit"
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors"
              >
                <LogOut size={13} />
                로그아웃
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {(['all', 'new', 'reviewing', 'done'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-2xl p-4 text-left transition-all border-2 ${
                filter === s ? 'border-orange-500 bg-white shadow-md' : 'border-transparent bg-white hover:border-gray-200'
              }`}
            >
              <p className="text-2xl font-black text-gray-900 mb-1">{counts[s]}</p>
              <p className="text-xs text-gray-500 font-bold">
                {s === 'all' ? '전체' : STATUS_LABEL[s]}
              </p>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* List */}
          <div className="space-y-3">
            <h2 className="text-sm font-black text-gray-700 px-1">
              {filter === 'all' ? '전체 문의' : STATUS_LABEL[filter]} ({filtered.length}건)
            </h2>
            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center text-gray-400 text-sm">
                문의가 없습니다
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className={`bg-white rounded-2xl p-4 cursor-pointer transition-all border-2 hover:shadow-md ${
                    selected?.id === item.id ? 'border-orange-500' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${STATUS_COLOR[item.status]}`}>
                        {STATUS_ICON[item.status]}
                        {STATUS_LABEL[item.status]}
                      </span>
                      <span className="text-xs text-gray-400">{item.serviceType}</span>
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">
                      {formatDate(item.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{item.name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Phone size={11} className="text-gray-400" />
                    <p className="text-xs text-gray-500">{item.phone}</p>
                  </div>
                  {item.address && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={11} className="text-gray-400" />
                      <p className="text-xs text-gray-500 truncate">{item.address}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Detail */}
          <div className="lg:sticky lg:top-6">
            {selected ? (
              <div className="bg-white rounded-2xl p-6 border-2 border-orange-100">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-black text-gray-900">문의 상세</h2>
                  <button
                    onClick={() => handleDelete(selected.id)}
                    className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={13} /> 삭제
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">신청일시</span>
                    <span className="font-bold text-gray-800">{formatDate(selected.createdAt)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">서비스 종류</span>
                    <span className="font-bold text-gray-800">{selected.serviceType}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">이름</span>
                    <span className="font-bold text-gray-800">{selected.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">연락처</span>
                    <a href={`tel:${selected.phone}`} className="font-bold text-orange-600 hover:underline">
                      {selected.phone}
                    </a>
                  </div>
                  {selected.address && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">현장 주소</span>
                      <span className="font-bold text-gray-800 text-right max-w-[60%]">{selected.address}</span>
                    </div>
                  )}
                  {selected.detail && (
                    <div className="flex flex-col gap-1 text-sm pt-3 border-t border-gray-100">
                      <span className="text-gray-400 flex items-center gap-1"><FileText size={12} /> 상세 내용</span>
                      <p className="text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-3 text-xs">{selected.detail}</p>
                    </div>
                  )}
                </div>

                {/* 상태 변경 */}
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-2">상태 변경</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['new', 'reviewing', 'done'] as InquiryStatus[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(selected.id, s)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all ${
                          selected.status === s
                            ? 'bg-orange-500 text-white shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {STATUS_LABEL[s]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 전화 바로 걸기 */}
                <a
                  href={`tel:${selected.phone}`}
                  className="mt-4 flex items-center justify-center gap-2 w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-2xl text-sm transition-all"
                >
                  <Phone size={15} /> {selected.phone} 바로 전화
                </a>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center text-gray-400">
                <FileText size={32} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">왼쪽 목록에서 문의를 선택하면<br />상세 내용이 표시됩니다</p>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* 비밀번호 변경 모달 */}
      {showPwModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
                <KeyRound size={16} className="text-orange-500" />
                비밀번호 변경
              </h2>
              <button
                onClick={() => setShowPwModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {pwSuccess ? (
              <div className="text-center py-6">
                <CheckCircle2 size={40} className="text-green-500 mx-auto mb-3" />
                <p className="text-sm font-bold text-gray-800">비밀번호가 변경되었습니다</p>
              </div>
            ) : (
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">현재 비밀번호</label>
                  <input
                    type="password"
                    required
                    value={pwForm.current}
                    onChange={(e) => setPwForm((f) => ({ ...f, current: e.target.value }))}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">새 비밀번호</label>
                  <input
                    type="password"
                    required
                    value={pwForm.next}
                    onChange={(e) => setPwForm((f) => ({ ...f, next: e.target.value }))}
                    placeholder="6자 이상"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 transition-colors placeholder:text-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">새 비밀번호 확인</label>
                  <input
                    type="password"
                    required
                    value={pwForm.confirm}
                    onChange={(e) => setPwForm((f) => ({ ...f, confirm: e.target.value }))}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                {pwError && (
                  <p className="text-red-500 text-xs font-bold text-center">{pwError}</p>
                )}
                <button
                  type="submit"
                  disabled={pwLoading}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-3 rounded-xl text-sm transition-all"
                >
                  {pwLoading ? '변경 중...' : '변경하기'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
