'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { config } from '@/server/config'
import { getDb } from '@/server/db'
import { configTable } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

const CONFIG_KEY = 'admin_password'

async function getAdminPassword(): Promise<string> {
  try {
    const db = await getDb()
    const row = await db
      .select()
      .from(configTable)
      .where(eq(configTable.label, CONFIG_KEY))
      .get()
    return row?.value ?? config.ADMIN_PASSWORD
  } catch {
    return config.ADMIN_PASSWORD
  }
}

export async function adminLogin(formData: FormData) {
  const password = formData.get('password') as string
  const adminPassword = await getAdminPassword()

  if (password === adminPassword) {
    const cookieStore = await cookies()
    cookieStore.set('admin_token', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24,
      path: '/',
    })
    redirect('/admin')
  }

  return { error: '비밀번호가 올바르지 않습니다.' }
}

export async function adminLogout() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_token')
  redirect('/admin/login')
}

export async function changeAdminPassword(formData: FormData) {
  const current = formData.get('current') as string
  const next = formData.get('next') as string
  const confirm = formData.get('confirm') as string

  const adminPassword = await getAdminPassword()
  if (current !== adminPassword) {
    return { error: '현재 비밀번호가 올바르지 않습니다.' }
  }
  if (next.length < 6) {
    return { error: '새 비밀번호는 6자 이상이어야 합니다.' }
  }
  if (next !== confirm) {
    return { error: '새 비밀번호가 일치하지 않습니다.' }
  }

  const db = await getDb()
  const existing = await db
    .select()
    .from(configTable)
    .where(eq(configTable.label, CONFIG_KEY))
    .get()

  if (existing) {
    await db
      .update(configTable)
      .set({ value: next })
      .where(eq(configTable.label, CONFIG_KEY))
  } else {
    await db.insert(configTable).values({
      label: CONFIG_KEY,
      description: '관리자 비밀번호',
      value: next,
    })
  }

  return { success: true }
}
