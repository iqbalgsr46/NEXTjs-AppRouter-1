'use client'

import { useState } from 'react'
import LoadingScreen from '../components/LoadingScreen'
import Aurora from '../components/Aurora'

export default function Home() {
  const [showContent, setShowContent] = useState(false)

  return (
    <>
      <LoadingScreen onComplete={() => setShowContent(true)} />
      {showContent && (
        <main className={`relative w-screen h-screen bg-black overflow-hidden transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <Aurora 
            colorStops={['#5227FF', '#7cff67', '#5227FF']} 
            amplitude={1.0} 
            blend={0.5}
          />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <h1 className="text-5xl font-bold text-white">Welcome to Home</h1>
          </div>
        </main>
      )}
    </>
  )
}