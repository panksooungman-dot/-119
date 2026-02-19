import { createStateFactory } from '@/lib/state'
import type { InquiryState, InquiryActions } from './types'
import { createInquiryActions } from './actions'

export const [useInquiry, useInquiryContext] = createStateFactory<InquiryState, InquiryActions>({
  initialize: () => ({
    inquiries: [],
    isLoading: false,
  }),
  actions: (set, get, context) => ({
    ...createInquiryActions(set, get, context),
  }),
})
