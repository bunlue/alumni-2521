'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'

interface Event {
  id: string
  title: string
  date: string
  location: string
  description: string
  image_url: string | null
  registrations_count: number
}

export default function EventList({
  initialEvents,
  isLoggedIn
}: {
  initialEvents: Event[],
  isLoggedIn: boolean
}) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming')
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const filteredEvents = initialEvents.filter(event => {
    const eventDate = new Date(event.date)
    eventDate.setHours(0, 0, 0, 0)

    if (activeTab === 'upcoming') {
      return eventDate >= today
    } else {
      return eventDate < today
    }
  })

  const handleRegister = async (eventId: string) => {
    if (!isLoggedIn) {
      router.push('/login')
      return
    }

    setLoadingId(eventId)
    try {
      const { data: { user } } = await supabase.auth.getUser()

      if (user) {
        const { error } = await supabase
          .from('event_registrations')
          .insert({
            event_id: eventId,
            user_id: user.id
          })

        if (error) {
          alert('เกิดข้อผิดพลาดในการลงทะเบียน: ' + error.message)
        } else {
          alert('ลงทะเบียนสำเร็จแล้ว!')
          router.refresh()
        }
      }
    } catch (err) {
      alert('เกิดข้อผิดพลาดที่ไม่คาดคิด')
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1 bg-slate-200 rounded-xl">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'upcoming'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            กำลังจะมา
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'past'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ผ่านมาแล้ว
          </button>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div key={event.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all group">
              <div className="flex flex-col sm:flex-row">
                {/* Image Section */}
                <div className="sm:w-48 h-48 relative bg-slate-100">
                  {event.image_url ? (
                    <Image
                      src={event.image_url}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 font-bold">
                      No Image
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-800">{event.title}</h3>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-slate-500">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-//9 5h10M21 21l-4.286-4.286A4 4 0 0015.428 15H8.572a4 4 0 00-3.286 3.714L3 21" />
                        {/* Fallback simplified calendar icon */}
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      {new Date(event.date).toLocaleDateString('th-TH', { dateStyle: 'long' })}
                    </div>
                    <div className="flex items-center text-sm text-slate-500">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {event.location || 'ไม่ได้ระบุสถานที่'}
                    </div>
                    <div className="flex items-center text-sm text-slate-500">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3m12 0h6m-9 0a6 6 0 100-12 6 6 0 000 12z" />
                      </svg>
                      ผู้ลงทะเบียน {event.registrations_count} คน
                    </div>
                  </div>

                  <button
                    onClick={() => handleRegister(event.id)}
                    disabled={loadingId === event.id}
                    className={`mt-auto w-full py-2.5 rounded-xl font-semibold transition-all ${
                      loadingId === event.id
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {loadingId === event.id ? 'กำลังบันทึก...' : 'ลงทะเบียนเข้าร่วม'}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            ไม่พบกิจกรรมในหมวดหมู่นี้
          </div>
        )}
      </div>
    </div>
  )
}
