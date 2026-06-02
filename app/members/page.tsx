import { createClient } from "@/lib/supabase/server"
import MemberDirectory from "./MemberDirectory"

export default async function MembersPage() {
  const supabase = await createClient()

  // 1. Check Authentication Status
  const { data: { user } } = await supabase.auth.getUser()

  // 2. Fetch members based on authorization
  let query = supabase.from('profiles').select('*')

  if (!user) {
    // Public view: Only see is_public = true
    query = query.eq('is_public', true)
  }

  const { data: members, error } = await query.order('full_name', { ascending: true })

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center p-6 bg-red-50 border border-red-100 rounded-2xl text-red-600">
          <h1 className="text-xl font-bold mb-2">เกิดข้อผิดพลาด</h1>
          <p>{error.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">ทำเนียบสมาชิก</h1>
          <p className="text-slate-500">
            {user
              ? "รายชื่อสมาชิกทั้งหมดของวิศวะจุฬา รุ่น 2521"
              : "รายชื่อสมาชิกที่เปิดเผยข้อมูลต่อสาธารณะ"}
          </p>
        </div>

        <MemberDirectory initialMembers={members || []} />
      </div>
    </div>
  )
}
