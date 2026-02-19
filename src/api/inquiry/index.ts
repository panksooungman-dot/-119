import type { InquiryAPI } from './types'
export * from './types'

import { create } from './actions/create'
import { findAll } from './actions/find-all'
import { updateStatus } from './actions/update-status'
import { remove } from './actions/remove'

export const inquiry: InquiryAPI = {
  create,
  findAll,
  updateStatus,
  remove,
}
