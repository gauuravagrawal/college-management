'use client'

import { FileText, CreditCard, Home, GraduationCap, Clock, TrendingUp } from 'lucide-react'

const stats = [
  {
    title: 'Documents',
    value: '4/5',
    subtitle: 'Uploaded',
    icon: FileText,
    color: 'blue',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Fees Paid',
    value: '₹42,500',
    subtitle: 'of ₹85,000',
    icon: CreditCard,
    color: 'orange',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600'
  },
  {
    title: 'Hostel',
    value: 'Block A',
    subtitle: 'Room 204',
    icon: Home,
    color: 'green',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    title: 'Attendance',
    value: '95%',
    subtitle: 'This Month',
    icon: GraduationCap,
    color: 'purple',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  }
]

const recentActivity = [
  {
    id: 1,
    title: 'Document Verified',
    description: 'Aadhaar Card verified successfully',
    time: '2 hours ago',
    type: 'success'
  },
  {
    id: 2,
    title: 'Fee Installment Received',
    description: '₹42,500 received via UPI',
    time: '1 day ago',
    type: 'success'
  },
  {
    id: 3,
    title: 'Mentor Assigned',
    description: 'Prof. Sarah Johnson assigned',
    time: '2 days ago',
    type: 'info'
  }
]

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Stats Cards */}
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div 
            key={stat.title}
            className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <Icon className={stat.iconColor} size={24} />
              </div>
              <TrendingUp className="text-green-500" size={16} />
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.subtitle}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
