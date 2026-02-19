'use server'

import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import type { InquiryStatus } from '../types'

export async function updateStatus(id: number, status: InquiryStatus): Promise<void> {
  const db = await getDb()
  await db
    .update(inquiriesTable)
    .set({ status })
    .where(eq(inquiriesTable.id, id))
}
