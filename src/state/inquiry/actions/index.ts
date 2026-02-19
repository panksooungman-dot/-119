import { inquiry } from '@/api/inquiry'
import type { StateSetFn, StateGetFn, StateContext } from '@/lib/state/types'
import type { InquiryState, InquiryActions, CreateInquiryRequest, InquiryStatus } from '../types'

export const createInquiryActions = (
  set: StateSetFn<InquiryState>,
  _get: StateGetFn<InquiryState, InquiryActions>,
  _context: StateContext
): InquiryActions => ({
  load: async () => {
    set((state) => { state.isLoading = true })
    try {
      const data = await inquiry.findAll()
      set((state) => { state.inquiries = data })
    } finally {
      set((state) => { state.isLoading = false })
    }
  },

  create: async (request: CreateInquiryRequest) => {
    await inquiry.create(request)
  },

  updateStatus: async (id: number, status: InquiryStatus) => {
    await inquiry.updateStatus(id, status)
    set((state) => {
      const item = state.inquiries.find((i) => i.id === id)
      if (item) item.status = status
    })
  },

  remove: async (id: number) => {
    await inquiry.remove(id)
    set((state) => {
      state.inquiries = state.inquiries.filter((i) => i.id !== id)
    })
  },
})
