export interface InquiryAPI {
  /** 문의 생성 */
  create: (request: CreateInquiryRequest) => Promise<{ id: number }>

  /** 문의 목록 조회 (관리자용) */
  findAll: () => Promise<InquirySimple[]>

  /** 문의 상태 변경 (관리자용) */
  updateStatus: (id: number, status: InquiryStatus) => Promise<void>

  /** 문의 삭제 (관리자용) */
  remove: (id: number) => Promise<void>
}

export type InquiryStatus = 'new' | 'reviewing' | 'done'

export type InquirySimple = {
  id: number
  serviceType: string
  name: string
  phone: string
  address: string
  detail: string
  status: InquiryStatus
  createdAt: string
}

export type CreateInquiryRequest = {
  serviceType: string
  name: string
  phone: string
  address: string
  detail: string
}
