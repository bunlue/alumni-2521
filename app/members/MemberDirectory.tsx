'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'

interface Member {
  id: string
  full_name: string
  faculty_dept: string
  occupation: string
  profile_image?: string
  is_public: boolean
}

export default function MemberDirectory({ initialMembers }: { initialMembers: Member[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')

  // Get unique departments for the filter dropdown
  const departments = useMemo(() => {
    const depts = new Set(initialMembers.map(m => m.faculty_dept).filter(Boolean))
    return ['All', ...Array.from(depts)]
  }, [initialMembers])

  // Filter members based on search and department
  const filteredMembers = useMemo(() => {
    return initialMembers.filter(member => {
      const matchesSearch = member.full_name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesDept = selectedDept === 'All' || member.faculty_dept === selectedDept
      return matchesSearch && matchesDept
    })
  }, [initialMembers, searchTerm, selectedDept])

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="ค้นหาชื่อสมาชิก..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
          <span className="absolute left-3 top-2.5 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </span>
        </div>

        <div className="w-full sm:w-64">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none bg-white"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept === 'All' ? 'ทุกภาควิชา' : dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {filteredMembers.map(member => (
          <div key={member.id} className="bg-white p-4 rounded-2xl border border-slate-200 text-center hover:shadow-md transition-all hover:border-blue-300 group">
            <div className="relative w-20 h-20 mx-auto mb-4">
              {member.profile_image ? (
                <div className="w-full h-full relative rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-blue-200 transition-colors">
                  <Image
                    src={member.profile_image}
                    alt={member.full_name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-full rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold border-2 border-blue-200">
                  {member.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
            </div>
            <h3 className="font-bold text-slate-800 truncate mb-1" title={member.full_name}>
              {member.full_name}
            </h3>
            <p className="text-xs text-blue-600 font-medium mb-1 truncate">
              {member.faculty_dept || 'ไม่ระบุภาควิชา'}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {member.occupation || 'ไม่ระบุอาชีพ'}
            </p>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="py-20 text-center text-slate-400">
          <p>ไม่พบสมาชิกที่ตรงกับการค้นหา</p>
        </div>
      )}
    </div>
  )
}
