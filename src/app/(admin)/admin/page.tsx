import { inquiry } from '@/api/inquiry'
import AdminPage from '@/page/admin'

export const metadata = {
  title: '관리자 | 경기금속.철거',
}

export default async function Page() {
  const inquiries = await inquiry.findAll()
  return <AdminPage initialInquiries={inquiries} />
}
