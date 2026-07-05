import { useState } from 'react'
import ImageTrail from './components/ImageTrail'

const images = [
  'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80',
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=400&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&q=80',
  'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&q=80',
]

function App() {
  const [variant, setVariant] = useState(1)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <div className="pointer-events-auto absolute top-6 left-1/2 z-[200] flex -translate-x-1/2 flex-wrap justify-center gap-2 px-4">
        {Array.from({ length: 8 }, (_, i) => i + 1).map(v => (
          <button
            key={v}
            onClick={() => setVariant(v)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              variant === v
                ? 'border-white bg-white text-black'
                : 'border-white/30 text-white/70 hover:border-white/60'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      <div style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
        <ImageTrail key={variant} items={images} variant={variant} />
      </div>
    </div>
  )
}

export default App
