import { useState, useEffect, useRef } from 'react'
import audioEngine from '@audio/AudioEngine'
import { drawFrequencySpectrum, drawFrequencyResponse } from '@utils/audioVisualization'

function FrequencySurgeon() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [frequency, setFrequency] = useState(440)
  const [eqGain, setEqGain] = useState(0)
  const [eqFreq, setEqFreq] = useState(1000)
  const spectrumCanvasRef = useRef(null)
  const eqCanvasRef = useRef(null)

  useEffect(() => {
    audioEngine.init()
    return () => {
      if (isPlaying) {
        audioEngine.stopOscillator('freq-surgeon')
      }
    }
  }, [isPlaying])

  const handlePlayToggle = async () => {
    if (!audioEngine.isReady()) {
      await audioEngine.init()
    }

    if (isPlaying) {
      audioEngine.stopOscillator('freq-surgeon')
      setIsPlaying(false)
    } else {
      audioEngine.createOscillator('freq-surgeon', { frequency, type: 'sine' })
      audioEngine.startOscillator('freq-surgeon')
      setIsPlaying(true)
    }
  }

  const handleFrequencyChange = (e) => {
    const newFreq = parseFloat(e.target.value)
    setFrequency(newFreq)
    if (isPlaying) {
      audioEngine.updateOscillator('freq-surgeon', { frequency: newFreq })
    }
  }

  return (
    <div className="container">
      <h1>📊 Frequency Surgeon</h1>
      <p className="text-secondary">Master EQ and frequency analysis</p>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Interactive Frequency Explorer</h3>

        <div style={{ marginTop: '1rem' }}>
          <button onClick={handlePlayToggle} className="btn btn-primary">
            {isPlaying ? 'Stop' : 'Play'} Tone
          </button>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label>Frequency: {frequency} Hz</label>
          <input
            type="range"
            min="20"
            max="20000"
            value={frequency}
            onChange={handleFrequencyChange}
            className="input"
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ marginTop: '2rem' }}>
          <canvas
            ref={spectrumCanvasRef}
            width={800}
            height={200}
            style={{ width: '100%', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Frequency Ranges Guide</h3>
        <table style={{ width: '100%', marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>Range</th>
              <th>Description</th>
              <th>Typical Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>20-60 Hz</td>
              <td>Sub-bass</td>
              <td>Kick drum fundamental, bass depth</td>
            </tr>
            <tr>
              <td>60-250 Hz</td>
              <td>Bass</td>
              <td>Warmth, body, power</td>
            </tr>
            <tr>
              <td>250-500 Hz</td>
              <td>Low Mids</td>
              <td>Muddiness can occur here</td>
            </tr>
            <tr>
              <td>500 Hz-2 kHz</td>
              <td>Midrange</td>
              <td>Body of most instruments</td>
            </tr>
            <tr>
              <td>2-5 kHz</td>
              <td>Upper Mids</td>
              <td>Presence, clarity, definition</td>
            </tr>
            <tr>
              <td>5-8 kHz</td>
              <td>Brilliance</td>
              <td>Sibilance, attack, edge</td>
            </tr>
            <tr>
              <td>8-20 kHz</td>
              <td>Air</td>
              <td>Space, sparkle, shimmer</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FrequencySurgeon
