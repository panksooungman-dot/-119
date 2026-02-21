'use client'

import { useEffect, useState } from 'react'
import { Phone, Mail, Calendar, FileText } from 'lucide-react'

interface Inquiry {
  id: number
  name: string
  phone: string
  serviceType: string
  address: string
  detail: string
  status: string
  createdAt: string
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    try {
      const response = await fetch('/api/inquiries')
      const result = await response.json() as { success: boolean; data: Inquiry[] }
      if (result.success) {
        setInquiries(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch inquiries:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; color: string }> = {
      new: { label: '신규', color: 'bg-orange-500 text-white' },
      contacted: { label: '연락완료', color: 'bg-blue-500 text-white' },
      completed: { label: '완료', color: 'bg-green-500 text-white' },
    }
    const statusInfo = statusMap[status] || statusMap.new
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusInfo.color}`}>
        {statusInfo.label}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4" />
          <p className="text-gray-600">문의 내역 불러오는 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">문의 관리</h1>
          <p className="text-gray-600">총 {inquiries.length}건의 문의가 있습니다</p>
        </div>

        {/* Inquiries List */}
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">아직 문의가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-500 font-black text-lg">
                        {inquiry.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{inquiry.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <Calendar size={14} />
                        {formatDate(inquiry.createdAt)}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(inquiry.status)}
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone size={18} className="text-orange-500" />
                    <a
                      href={`tel:${inquiry.phone}`}
                      className="font-semibold hover:text-orange-500 transition-colors"
                    >
                      {inquiry.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FileText size={18} className="text-orange-500" />
                    <span className="font-semibold">{inquiry.serviceType || '미선택'}</span>
                  </div>
                </div>

                {inquiry.address && (
                  <div className="mb-3">
                    <p className="text-sm text-gray-500 mb-1">현장 주소</p>
                    <p className="text-gray-900">{inquiry.address}</p>
                  </div>
                )}

                {inquiry.detail && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-2">상세 내용</p>
                    <p className="text-gray-900 leading-relaxed">{inquiry.detail}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
