'use client'

import { Check, Circle, Upload, CreditCard, Home, BookOpen, Clock } from 'lucide-react'

const steps = [
  {
    id: 1,
    title: 'Registration Complete',
    description: 'Basic details submitted',
    icon: Check,
    status: 'completed',
    date: 'Aug 15, 2024'
  },
  {
    id: 2,
    title: 'Documents Uploaded',
    description: 'ID, Photo, Certificates',
    icon: Upload,
    status: 'completed',
    date: 'Aug 18, 2024'
  },
  {
    id: 3,
    title: 'Fee Payment',
    description: 'Semester 1 & Hostel',
    icon: CreditCard,
    status: 'in-progress',
    date: 'Due: Aug 25, 2024'
  },
  {
    id: 4,
    title: 'Hostel Assigned',
    description: 'Block A, Room 204',
    icon: Home,
    status: 'pending',
    date: 'After fee payment'
  },
  {
    id: 5,
    title: 'Academic Access',
    description: 'LMS & Library Access',
    icon: BookOpen,
    status: 'pending',
    date: 'After orientation'
  }
]

export default function ProgressTracker() {
  const completedSteps = steps.filter(s => s.status === 'completed').length
  const progressPercentage = (completedSteps / steps.length) * 100

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Onboarding Progress</h2>
          <p className="text-sm text-gray-500 mt-1">{completedSteps} of {steps.length} steps completed</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-primary-600">{Math.round(progressPercentage)}%</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-3 bg-gray-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isCompleted = step.status === 'completed'
          const isInProgress = step.status === 'in-progress'
          const isPending = step.status === 'pending'

          return (
            <div 
              key={step.id}
              className={`
                relative flex items-start gap-4 p-4 rounded-xl transition-all duration-300
                ${isCompleted ? 'bg-green-50' : isInProgress ? 'bg-blue-50' : 'bg-gray-50'}
              `}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className={`
                  absolute left-[30px] top-14 w-0.5 h-12 
                  ${isCompleted ? 'bg-green-300' : 'bg-gray-200'}
                `} />
              )}

              {/* Icon */}
              <div className={`
                relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0
                ${isCompleted ? 'bg-green-500' : isInProgress ? 'bg-primary-500' : 'bg-gray-300'}
              `}>
                {isCompleted ? (
                  <Check className="text-white" size={20} />
                ) : isInProgress ? (
                  <Clock className="text-white animate-pulse" size={20} />
                ) : (
                  <Circle className="text-gray-500" size={20} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className={`
                    font-semibold
                    ${isCompleted ? 'text-green-700' : isInProgress ? 'text-primary-700' : 'text-gray-600'}
                  `}>
                    {step.title}
                  </h3>
                  {isInProgress && (
                    <span className="px-2 py-0.5 bg-primary-100 text-primary-600 text-xs font-medium rounded-full">
                      In Progress
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{step.description}</p>
                <p className={`
                  text-xs mt-1
                  ${isCompleted ? 'text-green-600' : isInProgress ? 'text-primary-500' : 'text-gray-400'}
                `}>
                  {step.date}
                </p>
              </div>

              {/* Action Button for in-progress step */}
              {isInProgress && (
                <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                  Pay Now
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Summary Card */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl border border-primary-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <BookOpen className="text-primary-600" size={20} />
          </div>
          <div>
            <p className="font-medium text-primary-800">Next Step: Fee Payment</p>
            <p className="text-sm text-primary-600">Complete your semester 1 fee of ₹85,000</p>
          </div>
        </div>
      </div>
    </div>
  )
}
