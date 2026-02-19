'use server'

import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'
import { desc } from 'drizzle-orm'
import type { InquirySimple } from '../types'

export async function findAll(): Promise<InquirySimple[]> {
  const db = await getDb()
  const rows = await db
    .select()
    .from(inquiriesTable)
    .orderBy(desc(inquiriesTable.id))

  return rows.map((r) => ({
    id: r.id,
    serviceType: r.serviceType,
    name: r.name,
    phone: r.phone,
    address: r.address,
    detail: r.detail,
    status: r.status as InquirySimple['status'],
    createdAt: r.createdAt,
  }))
}
