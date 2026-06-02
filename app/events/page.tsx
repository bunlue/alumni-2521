import { createClient } from "@/lib/supabase/server"
import EventList from "./EventList"

export default async function EventsPage() {
  const supabase = await createClient()

  // 1. Check Auth Status
  const { data: { user } } = await supabase.auth.getUser()

  // 2. Fetch Events and their registration counts
  // We use the join syntax to get the count of related records in event_registrations
  const { data: eventsData, error } = await supabase
    .from('events')
    .select(`
      *,
      event_registrations(count)
    `)
    .order('event_date', { ascending: false })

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

  // 3. Transform data to include a flat count
  const events = (eventsData || []).map(event => ({
    ...event,
    registrations_count: event.event_registrations?.[0]?.count || 0
  }))

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">กิจกรรมและงานพบปะ</h1>
          <p className="text-slate-500">
            ติดตามข่าวสารการนัดหมาย และร่วมลงทะเบียนกิจกรรมต่างๆ ของรุ่น 2521
          </p>
        </div>

        <EventList
          initialEvents={events}
          isLoggedIn={!!user}
        />
      </div>
    </div>
  )
}
