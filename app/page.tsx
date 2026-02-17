'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import ProgressTracker from '@/components/ProgressTracker'
import DashboardStats from '@/components/DashboardStats'
import DocumentUpload from '@/components/DocumentUpload'
import FeePortal from '@/components/FeePortal'
import AcademicHub from '@/components/AcademicHub'
import AIChatWidget from '@/components/AIChatWidget'

type Tab = 'dashboard' | 'documents' | 'fees' | 'academic' | 'support'

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary-800 to-primary-600 rounded-2xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-2">Welcome back, Rahul Sharma!</h1>
              <p className="text-primary-100">Registration No: ENG2024-0523 | Branch: Computer Science</p>
            </div>
            
            {/* Stats Cards */}
            <DashboardStats />
            
            {/* Progress Tracker */}
            <ProgressTracker />
          </div>
        )
      case 'documents':
        return <DocumentUpload />
      case 'fees':
        return <FeePortal />
      case 'academic':
        return <AcademicHub />
      case 'support':
        return (
          <div className="bg-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">24/7 AI Support</h2>
            <p className="text-gray-600">Chat with our AI assistant for instant help with your onboarding queries.</p>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-primary-600 font-medium">Try asking: "What documents do I need to upload?"</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content */}
      <main className="flex-1 ml-0 lg:ml-64 p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  )
}
