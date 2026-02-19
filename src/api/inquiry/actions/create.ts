'use server'

import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'
import type { CreateInquiryRequest } from '../types'

export async function create(request: CreateInquiryRequest): Promise<{ id: number }> {
  const db = await getDb()
  const result = await db.insert(inquiriesTable).values({
    serviceType: request.serviceType,
    name: request.name,
    phone: request.phone,
    address: request.address,
    detail: request.detail,
    status: 'new',
    createdAt: new Date().toISOString(),
  }).returning({ id: inquiriesTable.id })

  return { id: result[0].id }
}
