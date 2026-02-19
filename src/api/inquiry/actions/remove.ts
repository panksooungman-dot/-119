'use server'

import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export async function remove(id: number): Promise<void> {
  const db = await getDb()
  await db.delete(inquiriesTable).where(eq(inquiriesTable.id, id))
}
