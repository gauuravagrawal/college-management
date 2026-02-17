'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, Check, X, Eye, Download, AlertCircle } from 'lucide-react'

interface Document {
  id: number
  name: string
  status: 'uploaded' | 'verified' | 'pending' | 'rejected'
  uploadDate?: string
  file?: File
}

const requiredDocuments = [
  { id: 1, name: 'Aadhaar Card', required: true },
  { id: 2, name: '10th Mark Sheet', required: true },
  { id: 3, name: '12th Mark Sheet', required: true },
  { id: 4, name: 'Transfer Certificate', required: true },
  { id: 5, name: 'Passport Size Photo', required: true },
  { id: 6, name: 'Income Certificate', required: false },
]

export default function DocumentUpload() {
  const [documents, setDocuments] = useState<Document[]>([
    { id: 1, name: 'Aadhaar Card', status: 'verified', uploadDate: 'Aug 18, 2024' },
    { id: 2, name: '10th Mark Sheet', status: 'verified', uploadDate: 'Aug 18, 2024' },
    { id: 3, name: '12th Mark Sheet', status: 'pending' },
    { id: 4, name: 'Transfer Certificate', status: 'rejected', uploadDate: 'Aug 17, 2024' },
    { id: 5, name: 'Passport Size Photo', status: 'uploaded', uploadDate: 'Aug 19, 2024' },
    { id: 6, name: 'Income Certificate', status: 'pending' },
  ])

  const [dragActive, setDragActive] = useState<number | null>(null)
  const [selectedDoc, setSelectedDoc] = useState<number | null>(null)

  const handleDrag = useCallback((id: number, e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(id)
    } else if (e.type === 'dragleave') {
      setDragActive(null)
    }
  }, [])

  const handleDrop = useCallback((id: number, e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(null)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      setDocuments(prev => prev.map(doc => 
        doc.id === id 
          ? { ...doc, status: 'uploaded', file, uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }
          : doc
      ))
    }
  }, [])

  const handleFileSelect = useCallback((id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setDocuments(prev => prev.map(doc => 
        doc.id === id 
          ? { ...doc, status: 'uploaded', file, uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }
          : doc
      ))
    }
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'uploaded':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <Check size={16} />
      case 'uploaded':
        return <Upload size={16} />
      case 'rejected':
        return <X size={16} />
      default:
        return <AlertCircle size={16} />
    }
  }

  const verifiedCount = documents.filter(d => d.status === 'verified').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Document Upload</h2>
            <p className="text-gray-500 mt-1">Upload and verify your documents for admission</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Progress</p>
            <p className="text-2xl font-bold text-primary-600">{verifiedCount}/{documents.length}</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 h-2 bg-gray-100 rounded-full">
          <div 
            className="h-full bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${(verifiedCount / documents.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc) => (
          <div 
            key={doc.id}
            className={`
              bg-white rounded-xl p-5 shadow-sm border-2 transition-all duration-200
              ${dragActive === doc.id ? 'border-primary-500 bg-primary-50' : 'border-transparent'}
              ${doc.status === 'rejected' ? 'border-red-200' : ''}
            `}
            onDragEnter={(e) => handleDrag(doc.id, e)}
            onDragLeave={(e) => handleDrag(doc.id, e)}
            onDragOver={(e) => handleDrag(doc.id, e)}
            onDrop={(e) => handleDrop(doc.id, e)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${doc.status === 'verified' ? 'bg-green-100' : doc.status === 'rejected' ? 'bg-red-100' : 'bg-gray-100'}`}>
                <FileText className={doc.status === 'verified' ? 'text-green-600' : doc.status === 'rejected' ? 'text-red-600' : 'text-gray-600'} size={20} />
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(doc.status)} flex items-center gap-1`}>
                {getStatusIcon(doc.status)}
                {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
              </span>
            </div>

            <h3 className="font-semibold text-gray-800 mb-1">{doc.name}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {doc.uploadDate ? `Uploaded: ${doc.uploadDate}` : 'Not uploaded'}
            </p>

            {doc.status === 'pending' || doc.status === 'rejected' ? (
              <label className={`
                w-full py-3 px-4 rounded-lg border-2 border-dashed cursor-pointer transition-colors flex items-center justify-center gap-2
                ${dragActive === doc.id ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'}
              `}>
                <Upload size={18} className="text-gray-500" />
                <span className="text-sm font-medium text-gray-600">
                  {doc.status === 'rejected' ? 'Re-upload' : 'Click to upload'}
                </span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileSelect(doc.id, e)}
                />
              </label>
            ) : doc.status === 'uploaded' ? (
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-3 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                  <Eye size={16} />
                  View
                </button>
                <button className="flex-1 py-2 px-3 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-1">
                  <Download size={16} />
                  Download
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-3 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-1">
                  <Check size={16} />
                  Verified
                </button>
                <button className="py-2 px-3 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                  <Eye size={16} />
                </button>
              </div>
            )}

            {doc.status === 'rejected' && (
              <p className="mt-2 text-xs text-red-600">Reason: Document is blurry. Please re-upload with clear image.</p>
            )}
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
        <h4 className="font-semibold text-blue-800 mb-2">Upload Instructions</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Supported formats: PDF, JPG, PNG (max 5MB)</li>
          <li>• Ensure documents are clear and legible</li>
          <li>• For Aadhaar, upload both front and back</li>
        </ul>
      </div>
    </div>
  )
}
