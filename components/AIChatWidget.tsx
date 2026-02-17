'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Minimize2, Bot, User, ChevronDown } from 'lucide-react'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const quickQuestions = [
  "What documents do I need?",
  "How to pay fees?",
  "When is orientation?",
  "How to contact my mentor?"
]

const faqResponses: Record<string, string> = {
  "what documents do i need": "You need to upload: 1) Aadhaar Card, 2) 10th Mark Sheet, 3) 12th Mark Sheet, 4) Transfer Certificate, and 5) Passport Size Photo. All documents should be clear and in PDF or image format.",
  "how to pay fees": "Go to the Fee Portal tab, select your payment method (UPI/Card/Net Banking), and click 'Pay Now'. You can pay the full amount or in installments.",
  "when is orientation": "The orientation program is scheduled for August 28, 2024 at 10:00 AM in the Main Auditorium. Attendance is mandatory for all new students.",
  "how to contact my mentor": "You can contact your mentor Prof. Sarah Johnson via email at sarah.johnson@innovgenius.edu or call at +91 98765 43210. Office hours: Mon-Fri, 10 AM to 4 PM.",
  "default": "I'm here to help! You can ask me about:\n• Document requirements\n• Fee payment process\n• Orientation details\n• Contacting your mentor\n• Academic calendar\n• Hostel information\n\nHow can I assist you today?"
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! I'm your INNOVGENIUS AI Assistant. I can help you with:\n\n• Document requirements\n• Fee payment process\n• Orientation details\n• Contacting your mentor\n• Academic information\n\nHow can I assist you today?",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userInput: string): string => {
    const key = Object.keys(faqResponses).find(k => 
      userInput.toLowerCase().includes(k)
    )
    return faqResponses[key || 'default']
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateResponse(userMessage.content)
      const assistantMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleQuickQuestion = (question: string) => {
    setInputValue(question)
    setTimeout(() => handleSend(), 100)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`
          fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 
          rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center
          group
          ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        `}
      >
        <MessageCircle className="text-white" size={24} />
        <span className="absolute right-16 bg-gray-800 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Need help?
        </span>
      </button>

      {/* Chat Window */}
      <div
        className={`
          fixed bottom-6 right-6 z-50 w-96 bg-white rounded-2xl shadow-2xl transition-all duration-300
          ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
          ${isMinimized ? 'h-16' : 'h-[500px]'}
        `}
      >
        {/* Header */}
        <div 
          className="bg-gradient-to-r from-primary-600 to-primary-800 p-4 rounded-t-2xl cursor-pointer"
          onClick={() => setIsMinimized(!isMinimized)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="text-white" size={20} />
              </div>
              <div>
                <h3 className="text-white font-semibold">INNOVGENIUS AI</h3>
                <p className="text-primary-200 text-xs">Always here to help</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsMinimized(!isMinimized)
                }}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <Minimize2 className="text-white" size={18} />
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsOpen(false)
                }}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="text-white" size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Chat Content */}
        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="h-[320px] overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                    ${message.role === 'user' ? 'bg-primary-100' : 'bg-green-100'}
                  `}>
                    {message.role === 'user' ? (
                      <User className="text-primary-600" size={16} />
                    ) : (
                      <Bot className="text-green-600" size={16} />
                    )}
                  </div>
                  <div className={`
                    max-w-[75%] p-3 rounded-2xl text-sm whitespace-pre-line
                    ${message.role === 'user' 
                      ? 'bg-primary-600 text-white rounded-br-md' 
                      : 'bg-gray-100 text-gray-800 rounded-bl-md'
                    }
                  `}>
                    {message.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Bot className="text-green-600" size={16} />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickQuestion(q)}
                    className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-primary-50 hover:text-primary-600 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="p-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
