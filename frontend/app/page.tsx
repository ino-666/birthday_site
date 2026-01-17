'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [candle1, setCandle1] = useState(true)
  const [candle2, setCandle2] = useState(true)
  const [showMessage, setShowMessage] = useState(false)

  const playBlowSound = () => {
    const AudioContext =
      window.AudioContext || (window as any).webkitAudioContext
    const context = new AudioContext()

    fetch('/sounds/breath.mp3')
      .then((res) => res.arrayBuffer())
      .then((buffer) => context.decodeAudioData(buffer))
      .then((audioBuffer) => {
        const source = context.createBufferSource()
        source.buffer = audioBuffer

        const gainNode = context.createGain()
        gainNode.gain.value = 1.6

        source.connect(gainNode)
        gainNode.connect(context.destination)
        source.start(0)
      })
  }

  const playClapSound = () => {
    const AudioContext =
      window.AudioContext || (window as any).webkitAudioContext
    const context = new AudioContext()

    fetch('/sounds/cheers.mp3')
      .then((res) => res.arrayBuffer())
      .then((buffer) => context.decodeAudioData(buffer))
      .then((audioBuffer) => {
        const source = context.createBufferSource()
        source.buffer = audioBuffer

        const gainNode = context.createGain()
        gainNode.gain.value = 1.0

        source.connect(gainNode)
        gainNode.connect(context.destination)
        source.start(0)
      })
  }

  const allOff = !candle1 && !candle2

  // 🎉 両方消えたら発火
  useEffect(() => {
    if (!allOff) return

    const timer = setTimeout(() => {
      setShowMessage(true)
      playClapSound()
    }, 800) // ← 少し間を置く

    return () => clearTimeout(timer)
  }, [allOff])

  return (
    <main className="w-screen h-screen flex items-center justify-center bg-black">
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex gap-12 mb-4">
          <Candle
            lit={candle1}
            onBlow={() => {
              playBlowSound()
              setCandle1(false)
            }}
          />
          <Candle
            lit={candle2}
            onBlow={() => {
              playBlowSound()
              setCandle2(false)
            }}
          />
        </div>

        {/* ケーキ */}
        <div className="w-48 h-24 bg-pink-300 rounded-b-2xl relative">
          <div className="absolute -top-4 left-0 w-full h-6 bg-white rounded-2xl" />
        </div>

        {/* 🎉 メッセージ */}
        {showMessage && (
          <div className="mt-12 text-white text-4xl font-bold animate-fade-in-soft">
            🎂 誕生日おめでとー！
          </div>
        )}
      </div>
    </main>
  )
}



function Candle({
  lit,
  onBlow,
}: {
  lit: boolean
  onBlow: () => void
}) {
  const [isBlowing, setIsBlowing] = useState(false)
  const [showSmoke, setShowSmoke] = useState(false)

  const handleClick = () => {
    if (!lit || isBlowing) return

    setIsBlowing(true)
    onBlow()

    // 🔥 炎が消えるアニメ時間
    setTimeout(() => {
      setShowSmoke(true)
    }, 150)

    // 💨 煙を消す
    setTimeout(() => {
      setShowSmoke(false)
    }, 800)
  }

  return (
    <div
      className="relative flex flex-col items-center cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative h-[88px] flex flex-col items-center">
        {/* 炎 */}
        {lit && (
          <div
            className={`
              absolute -top-2
              w-4 h-6
              bg-orange-400
              rounded-full
              blur-sm
              shadow-[0_0_20px_rgba(255,160,60,0.9)]
              transition-all duration-150
              ${
                isBlowing
                  ? 'scale-150 opacity-0'
                  : 'scale-100 opacity-100 animate-pulse'
              }
            `}
          />
        )}

        {/* 💨 煙 */}
        {showSmoke && (
          <div className="absolute -top-4 w-6 h-6 rounded-full bg-gray-300 opacity-70 animate-smoke" />
        )}

        {/* 蝋燭本体 */}
        <div className="mt-6 w-3 h-16 bg-white rounded" />
      </div>
    </div>
  )
}

