'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'

interface Campaign {
  id: string
  title: string
  description: string
  goal_amount: number
  current_amount: number
  qr_code_url: string | null
  account_number: string | null
  account_name: string | null
  bank_name: string | null
}

export default function DonationManager({
  initialCampaigns,
  isLoggedIn
}: {
  initialCampaigns: Campaign[],
  isLoggedIn: boolean
}) {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null)
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleOpenModal = (campaign: Campaign) => {
    if (!isLoggedIn) {
      router.push('/login')
      return
    }
    setSelectedCampaign(campaign)
  }

  const handleCloseModal = () => {
    setSelectedCampaign(null)
    setAmount('')
    setFile(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCampaign) return

    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Authentication required')

      let slipUrl = ''
      if (file) {
        const fileName = `${user.id}/${Date.now()}-${file.name}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('donations')
          .upload(fileName, file)

        if (uploadError) throw uploadError

        const { data: publicUrlData } = supabase.storage
          .from('donations')
          .getPublicUrl(fileName)

        slipUrl = publicUrlData.publicUrl
      }

      const { error: recordError } = await supabase
        .from('donation_records')
        .insert({
          campaign_id: selectedCampaign.id,
          user_id: user.id,
          amount: parseFloat(amount),
          slip_url: slipUrl
        })

      if (recordError) throw recordError

      alert('แจ้งโอนเงินสำเร็จแล้ว! ขอบคุณสำหรับการบริจาคครับ')
      handleCloseModal()
      router.refresh()
    } catch (err: any) {
      alert('เกิดข้อผิดพลาด: ' + (err.message || 'กรุณาลองใหม่อีกครั้ง'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {initialCampaigns.map(campaign => (
          <div key={campaign.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-all">
            <div className="p-6 flex-1">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{campaign.title}</h3>
              <p className="text-slate-600 mb-6">{campaign.description}</p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-24 h-24 bg-white p-1 rounded-lg border border-slate-200 relative overflow-hidden">
                    {campaign.qr_code_url ? (
                      <Image src={campaign.qr_code_url} alt="QR Code" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 text-xs text-center p-2">
                        QR Code
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-semibold text-slate-800">{campaign.bank_name || 'ระบุธนาคาร'}</p>
                    <p className="text-lg font-bold text-blue-600">{campaign.account_number || 'ระบุเลขบัญชี'}</p>
                    <p className="text-sm text-slate-500">{campaign.account_name || 'ระบุชื่อบัญชี'}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-500">ยอดบริจาคปัจจุบัน</span>
                    <span className="text-slate-800">{campaign.current_amount?.toLocaleString()} / {campaign.goal_amount?.toLocaleString()} บาท</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all duration-500"
                      style={{ width: `${Math.min((campaign.current_amount / campaign.goal_amount) * 100 || 0, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleOpenModal(campaign)}
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-sm"
              >
                แจ้งโอนเงิน
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">แจ้งโอนเงิน</h3>
              <button onClick={handleCloseModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">แคมเปญ</label>
                <p className="text-slate-600 font-semibold">{selectedCampaign.title}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">จำนวนเงิน (บาท)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">แนบสลิปการโอนเงิน</label>
                <input
                  type="file"
                  required
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-2.5 border border-slate-300 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-all"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  {loading ? 'กำลังบันทึก...' : 'ยืนยันการแจ้งโอน'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
