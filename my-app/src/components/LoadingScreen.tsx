'use client'

import { useState, useEffect } from 'react'
import CountUp from './CountUp'
import Aurora from './Aurora'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isLoading, setIsLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        setIsLoading(false)
        onComplete()
      }, 500)
    }, 3000)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!isLoading) return null

  return (
    <div className={`fixed inset-0 z-[999] w-screen h-screen bg-black overflow-hidden transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="absolute inset-0">
        <Aurora 
          colorStops={['#5227FF', '#7cff67', '#5227FF']} 
          amplitude={1.0} 
          blend={0.5}
        />
      </div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <CountUp
          from={0}
          to={100}
          separator=","
          direction="up"
          duration={2}
          className="text-9xl font-bold text-white"
          startCounting
        />
      </div>
    </div>
  )
}