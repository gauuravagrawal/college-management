'use client'

import { useState } from 'react'
import { BookOpen, Calendar, User, ExternalLink, Clock, MapPin, Video, Mail, Phone } from 'lucide-react'

const timetable = [
  { day: 'Monday', slots: [
    { time: '09:00 - 10:00', subject: 'Data Structures', room: 'Lab 301', type: 'Practical' },
    { time: '10:00 - 11:00', subject: 'Data Structures', room: 'Lab 301', type: 'Practical' },
    { time: '11:00 - 12:00', subject: 'Mathematics', room: 'Room 205', type: 'Theory' },
    { time: '14:00 - 15:00', subject: 'Operating Systems', room: 'Room 102', type: 'Theory' },
  ]},
  { day: 'Tuesday', slots: [
    { time: '09:00 - 10:00', subject: 'Computer Networks', room: 'Room 301', type: 'Theory' },
    { time: '10:00 - 11:00', subject: 'Database Management', room: 'Lab 105', type: 'Practical' },
    { time: '11:00 - 12:00', subject: 'Database Management', room: 'Lab 105', type: 'Practical' },
    { time: '14:00 - 15:00', subject: 'Mathematics', room: 'Room 205', type: 'Theory' },
  ]},
  { day: 'Wednesday', slots: [
    { time: '09:00 - 10:00', subject: 'Operating Systems', room: 'Lab 201', type: 'Practical' },
    { time: '10:00 - 11:00', subject: 'Operating Systems', room: 'Lab 201', type: 'Practical' },
    { time: '11:00 - 12:00', subject: 'Computer Networks', room: 'Room 301', type: 'Theory' },
    { time: '14:00 - 15:00', subject: 'Data Structures', room: 'Room 102', type: 'Theory' },
  ]},
  { day: 'Thursday', slots: [
    { time: '09:00 - 10:00', subject: 'Database Management', room: 'Room 105', type: 'Theory' },
    { time: '10:00 - 11:00', subject: 'Computer Networks', room: 'Lab 301', type: 'Practical' },
    { time: '11:00 - 12:00', subject: 'Computer Networks', room: 'Lab 301', type: 'Practical' },
    { time: '14:00 - 15:00', subject: 'Mathematics', room: 'Room 205', type: 'Theory' },
  ]},
  { day: 'Friday', slots: [
    { time: '09:00 - 10:00', subject: 'Data Structures', room: 'Room 102', type: 'Theory' },
    { time: '10:00 - 11:00', subject: 'Operating Systems', room: 'Room 102', type: 'Theory' },
    { time: '11:00 - 12:00', subject: 'Soft Skills', room: 'Room 401', type: 'Theory' },
    { time: '14:00 - 15:00', subject: 'Library', room: 'Library', type: 'Self Study' },
  ]},
]

const mentor = {
  name: 'Prof. Sarah Johnson',
  designation: 'Associate Professor',
  department: 'Computer Science & Engineering',
  email: 'sarah.johnson@innovgenius.edu',
  phone: '+91 98765 43210',
  office: 'Block B, Room 302',
  avatar: 'SJ',
  specialization: 'Machine Learning & Data Science',
  availability: 'Mon-Fri: 10:00 AM - 4:00 PM'
}

export default function AcademicHub() {
  const [selectedDay, setSelectedDay] = useState('Monday')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800">Academic Hub</h2>
        <p className="text-gray-500 mt-1">Access your timetable, LMS, and mentor information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timetable Section */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Calendar className="text-primary-600" size={20} />
              Weekly Timetable
            </h3>
          </div>

          {/* Day Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {timetable.map(day => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
                  ${selectedDay === day.day 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                {day.day}
              </button>
            ))}
          </div>

          {/* Timetable Slots */}
          <div className="space-y-3">
            {timetable.find(d => d.day === selectedDay)?.slots.map((slot, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="w-20 text-center shrink-0">
                  <p className="text-sm font-medium text-gray-800">{slot.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800">{slot.subject}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin size={14} />
                      {slot.room}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      slot.type === 'Practical' ? 'bg-blue-100 text-blue-700' :
                      slot.type === 'Theory' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {slot.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* LMS Access */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="text-primary-600" size={20} />
              LMS Access
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Course Enrolled</p>
                <p className="font-medium text-gray-800">B.Tech Computer Science (2024-2028)</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Current Semester</p>
                <p className="font-medium text-gray-800">Semester 1</p>
              </div>
              <button className="w-full py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2">
                <ExternalLink size={18} />
                Go to LMS
              </button>
            </div>
          </div>

          {/* Assigned Mentor */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <User className="text-primary-600" size={20} />
              Your Mentor
            </h3>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-white">{mentor.avatar}</span>
              </div>
              <h4 className="font-bold text-gray-800">{mentor.name}</h4>
              <p className="text-sm text-gray-500">{mentor.designation}</p>
              <p className="text-xs text-primary-600 mt-1">{mentor.specialization}</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail size={16} className="text-gray-400" />
                <span className="truncate">{mentor.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone size={16} className="text-gray-400" />
                <span>{mentor.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={16} className="text-gray-400" />
                <span>{mentor.office}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={16} className="text-gray-400" />
                <span>{mentor.availability}</span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 border border-primary-600 text-primary-600 rounded-xl font-medium hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
              <Video size={18} />
              Schedule Meeting
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
