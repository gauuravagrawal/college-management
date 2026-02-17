'use client'

import { useState } from 'react'
import { CreditCard, Check, Download, Receipt, Building, Smartphone, Wallet, Lock, ArrowLeft } from 'lucide-react'

interface FeeItem {
  id: number
  name: string
  amount: number
  status: 'paid' | 'pending' | 'overdue'
}

const feeStructure: FeeItem[] = [
  { id: 1, name: 'Tuition Fee (Sem 1)', amount: 50000, status: 'paid' },
  { id: 2, name: 'Hostel Fee', amount: 25000, status: 'pending' },
  { id: 3, name: 'Library Fee', amount: 2000, status: 'pending' },
  { id: 4, name: 'Lab Fee', amount: 5000, status: 'pending' },
  { id: 5, name: 'Exam Fee', amount: 3000, status: 'pending' },
]

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: Smartphone, available: true },
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, available: true },
  { id: 'netbanking', name: 'Net Banking', icon: Building, available: true },
  { id: 'wallet', name: 'Wallet', icon: Wallet, available: false },
]

export default function FeePortal() {
  const [selectedMethod, setSelectedMethod] = useState<string>('upi')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showReceipt, setShowReceipt] = useState(false)
  const [paidItems, setPaidItems] = useState<number[]>([1])

  const totalAmount = feeStructure
    .filter(item => item.status === 'pending')
    .reduce((sum, item) => sum + item.amount, 0)

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setPaidItems([...paidItems, 2, 3, 4, 5])
    setIsProcessing(false)
    setShowReceipt(true)
  }

  const downloadReceipt = () => {
    alert('Receipt downloaded!')
  }

  if (showReceipt) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Receipt Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Check size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Payment Successful!</h2>
                <p className="text-green-100">Transaction ID: TXN{Date.now()}</p>
              </div>
            </div>
          </div>

          {/* Receipt Body */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-gray-500">Receipt Number</p>
                <p className="font-semibold">RCP/2024/08/{Math.floor(Math.random() * 10000)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="border-t border-b border-gray-100 py-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-3">Payment Details</h3>
              {feeStructure.map(item => (
                <div key={item.id} className="flex justify-between py-2">
                  <span className="text-gray-600">{item.name}</span>
                  <span className="font-medium">₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center py-3 bg-gray-50 rounded-lg px-4">
              <span className="font-bold text-gray-800">Total Paid</span>
              <span className="text-2xl font-bold text-green-600">₹{totalAmount.toLocaleString()}</span>
            </div>

            <div className="mt-6 flex gap-3">
              <button 
                onClick={downloadReceipt}
                className="flex-1 py-3 px-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Receipt
              </button>
              <button 
                onClick={() => setShowReceipt(false)}
                className="py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Fee Portal</h2>
            <p className="text-gray-500 mt-1">View and pay your academic fees</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Amount Due</p>
            <p className="text-3xl font-bold text-primary-600">₹{totalAmount.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Fee Structure */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Fee Breakdown</h3>
        <div className="space-y-3">
          {feeStructure.map(item => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  item.status === 'paid' ? 'bg-green-100' : 'bg-gray-200'
                }`}>
                  {item.status === 'paid' ? (
                    <Check className="text-green-600" size={20} />
                  ) : (
                    <CreditCard className="text-gray-500" size={20} />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.status === 'paid' ? 'Paid' : 'Pending'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${item.status === 'paid' ? 'text-green-600' : 'text-gray-800'}`}>
                  ₹{item.amount.toLocaleString()}
                </p>
                {item.status === 'paid' && (
                  <p className="text-xs text-green-600">Paid on Aug 18, 2024</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="font-semibold text-gray-800">Total</span>
          <span className="text-2xl font-bold text-primary-600">₹{totalAmount.toLocaleString()}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Select Payment Method</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {paymentMethods.map(method => {
            const Icon = method.icon
            return (
              <button
                key={method.id}
                onClick={() => method.available && setSelectedMethod(method.id)}
                disabled={!method.available}
                className={`
                  p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2
                  ${selectedMethod === method.id 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                  ${!method.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <Icon size={24} className={selectedMethod === method.id ? 'text-primary-600' : 'text-gray-500'} />
                <span className={`text-sm font-medium ${selectedMethod === method.id ? 'text-primary-600' : 'text-gray-600'}`}>
                  {method.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`
            w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
            ${isProcessing 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800'
            }
            text-white shadow-lg hover:shadow-xl
          `}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Lock size={20} />
              Pay ₹{totalAmount.toLocaleString()} Securely
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-500 mt-4 flex items-center justify-center gap-1">
          <Lock size={14} />
          Your payment is secured with 256-bit SSL encryption
        </p>
      </div>
    </div>
  )
}
