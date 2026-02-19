'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { config } from '@/server/config'

export async function adminLogin(formData: FormData) {
  const password = formData.get('password') as string

  if (password === config.ADMIN_PASSWORD) {
    const cookieStore = await cookies()
    cookieStore.set('admin_token', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 24시간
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
