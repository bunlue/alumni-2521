import { createClient } from "@/lib/supabase/server"
import DonationManager from "./DonationManager"

export default async function DonationsPage() {
  const supabase = await createClient()

  // 1. Check Auth Status
  const { data: { user } } = await supabase.auth.getUser()

  // 2. Fetch Donation Campaigns
  const { data: campaigns, error } = await supabase
    .from('donation_campaigns')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center p-6 bg-red-50 border border-red-100 rounded-2xl text-red-600">
          <h1 className="text-xl font-bold mb-2">เกิดข้อผิดพลาดในการดึงข้อมูล</h1>
          <p>{error.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">แคมเปญบริจาค</h1>
          <p className="text-slate-500">
            ร่วมสนับสนุนกิจกรรมและช่วยเหลือสังคมผ่านกองทุนวิศวะจุฬา รุ่น 2521
          </p>
        </div>

        <DonationManager
          initialCampaigns={campaigns || []}
          isLoggedIn={!!user}
        />
      </div>
    </div>
  )
}
