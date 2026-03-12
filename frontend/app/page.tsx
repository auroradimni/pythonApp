'use client'

import { useState } from 'react'
import { PDFUploader } from '@/components/pdf-uploader'
import { ChatInterface } from '@/components/chat-interface'
import { FileText, Sparkles, Shield, Zap } from 'lucide-react'

export default function Home() {
  const [pdfContent, setPdfContent] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleUpload = (file: File, content: string) => {
    setFileName(file.name)
    setPdfContent(content)
    setIsProcessing(false)
  }

  const handleReset = () => {
    setPdfContent(null)
    setFileName('')
  }

  if (pdfContent) {
    return (
      <main className="min-h-screen bg-background p-4">
        <ChatInterface
          pdfContent={pdfContent}
          fileName={fileName}
          onReset={handleReset}
        />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-32">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Document Analysis</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Chat with your
              <span className="text-primary"> PDF documents</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Upload any PDF and instantly get answers to your questions. 
              Perfect for research papers, reports, contracts, and more.
            </p>
          </div>

          {/* Upload Area */}
          <PDFUploader
            onUpload={handleUpload}
            isProcessing={isProcessing}
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Any PDF Document
            </h3>
            <p className="text-muted-foreground text-sm">
              Upload research papers, contracts, reports, manuals, or any text-based PDF document.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Instant Answers
            </h3>
            <p className="text-muted-foreground text-sm">
              Get accurate answers to your questions in seconds. No more scrolling through pages.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Private & Secure
            </h3>
            <p className="text-muted-foreground text-sm">
              Your documents are processed securely and never stored permanently on our servers.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          Built with Python + Next.js + AI SDK
        </div>
      </footer>
    </main>
  )
}
