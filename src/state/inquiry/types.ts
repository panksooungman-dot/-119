import type { InquirySimple, InquiryStatus, CreateInquiryRequest } from '@/api/inquiry'

export type { InquirySimple, InquiryStatus, CreateInquiryRequest }

export type InquiryState = {
  inquiries: InquirySimple[]
  isLoading: boolean
}

export type InquiryActions = {
  load: () => Promise<void>
  create: (request: CreateInquiryRequest) => Promise<void>
  updateStatus: (id: number, status: InquiryStatus) => Promise<void>
  remove: (id: number) => Promise<void>
}
