import { getDb } from '@/server/db'
import { inquiriesTable } from '@/server/db/schema'
import { desc } from 'drizzle-orm'

export async function getInquiries() {
  const db = await getDb()

  const inquiries = await db
    .select()
    .from(inquiriesTable)
    .orderBy(desc(inquiriesTable.createdAt))
    .all()

  return inquiries
}
