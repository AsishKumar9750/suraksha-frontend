'use client'

import React from "react"

import { useState, useRef } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'

interface DetectionResult {
  type: string
  confidence: number
  timestamp: string
  description: string
}

export default function AnalyzerPage() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoPreview, setVideoPreview] = useState<string>('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<DetectionResult[]>([])
  const [analysisDone, setAnalysisDone] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setVideoPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
      setResults([])
      setAnalysisDone(false)
    }
  }

  const handleAnalyze = async () => {
    if (!videoFile) return

    setIsAnalyzing(true)
    
    // Simulate video analysis with realistic detection results
    setTimeout(() => {
      const mockDetections: DetectionResult[] = [
        {
          type: 'Person Detection',
          confidence: 0.98,
          timestamp: '00:05',
          description: 'Person detected in frame with high confidence',
        },
        {
          type: 'Abnormal Behavior',
          confidence: 0.87,
          timestamp: '00:12',
          description: 'Unusual movement pattern detected',
        },
        {
          type: 'Vehicle Detection',
          confidence: 0.92,
          timestamp: '00:18',
          description: 'Vehicle identified entering the monitored area',
        },
        {
          type: 'Loitering Alert',
          confidence: 0.85,
          timestamp: '00:25',
          description: 'Extended presence in restricted zone',
        },
        {
          type: 'Package Detection',
          confidence: 0.79,
          timestamp: '00:32',
          description: 'Unattended object detected',
        },
      ]
      
      setResults(mockDetections)
      setIsAnalyzing(false)
      setAnalysisDone(true)
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Video Analysis
            </span>
          </h1>
          <p className="text-gray-400">Upload and analyze security footage with AI-powered detection</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-2xl p-8 backdrop-blur">
              <h2 className="text-2xl font-bold text-white mb-6">Upload Video</h2>
              
              <div
                className="border-2 border-dashed border-cyan-500/50 rounded-xl p-12 text-center cursor-pointer hover:border-cyan-400 transition-colors bg-slate-900/50"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                <svg className="w-16 h-16 mx-auto text-cyan-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                
                <p className="text-gray-300 text-lg mb-2">
                  {videoFile ? videoFile.name : 'Drop video here or click to select'}
                </p>
                <p className="text-gray-500 text-sm">MP4, WebM, or Ogg (Max 500MB)</p>
              </div>

              {videoPreview && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-white mb-4">Video Preview</h3>
                  <video
                    src={videoPreview}
                    controls
                    className="w-full rounded-xl bg-black"
                  />
                </div>
              )}

              {videoFile && (
                <div className="mt-8 flex gap-4">
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:from-gray-600 disabled:to-gray-600 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105"
                  >
                    {isAnalyzing ? 'Analyzing...' : 'Analyze Video'}
                  </button>
                  <button
                    onClick={() => {
                      setVideoFile(null)
                      setVideoPreview('')
                      setResults([])
                      setAnalysisDone(false)
                    }}
                    className="px-6 py-3 border border-cyan-500/50 hover:border-cyan-400 text-cyan-400 font-semibold rounded-lg transition-colors"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-4">
            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur">
              <h3 className="text-lg font-bold text-white mb-4">Detection Features</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>Person & crowd detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>Vehicle identification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>Abnormal behavior alerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>Loitering detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>Package/object tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        {analysisDone && results.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Analysis Results
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((result, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-cyan-500/30 rounded-xl p-6 backdrop-blur hover:border-cyan-400 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{result.type}</h3>
                      <p className="text-sm text-gray-400">at {result.timestamp}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-400">
                        {Math.round(result.confidence * 100)}%
                      </div>
                      <p className="text-xs text-gray-500">confidence</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-900/50 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${result.confidence * 100}%` }}
                    />
                  </div>
                  
                  <p className="text-sm text-gray-300 mt-4">{result.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-slate-800/50 border border-cyan-500/30 rounded-xl backdrop-blur">
              <h3 className="text-lg font-bold text-white mb-4">Summary</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Total Detections</p>
                  <p className="text-3xl font-bold text-cyan-400">{results.length}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Avg Confidence</p>
                  <p className="text-3xl font-bold text-cyan-400">
                    {Math.round((results.reduce((a, b) => a + b.confidence, 0) / results.length) * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Duration</p>
                  <p className="text-3xl font-bold text-cyan-400">{Math.ceil(Math.random() * 60)}s</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {isAnalyzing && (
          <div className="mt-12 flex flex-col items-center justify-center py-12">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin" />
            </div>
            <p className="text-cyan-400 font-semibold">Analyzing video with AI...</p>
            <p className="text-gray-500 text-sm mt-2">This may take a moment</p>
          </div>
        )}
      </div>
    </main>
  )
}
