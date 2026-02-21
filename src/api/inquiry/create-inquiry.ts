import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'

export interface CreateInquiryInput {
  name: string
  phone: string
  serviceType?: string
  address?: string
  detail?: string
}

export async function createInquiry(input: CreateInquiryInput) {
  const db = await getDb()

  const result = await db.insert(inquiriesTable).values({
    name: input.name,
    phone: input.phone,
    serviceType: input.serviceType || '미선택',
    address: input.address || '',
    detail: input.detail || '',
    status: 'new',
    createdAt: new Date().toISOString(),
  }).returning()

  return result[0]
}
