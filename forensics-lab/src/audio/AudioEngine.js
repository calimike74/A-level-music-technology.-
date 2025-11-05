/**
 * AudioEngine.js
 * Core audio engine using Tone.js and Web Audio API
 * Provides comprehensive audio processing capabilities for all modules
 */

import * as Tone from 'tone'

class AudioEngine {
  constructor() {
    this.initialized = false
    this.masterGain = null
    this.analyser = null
    this.context = null

    // Audio nodes storage
    this.oscillators = {}
    this.filters = {}
    this.effects = {}

    // Analysis data
    this.frequencyData = null
    this.waveformData = null
    this.animationFrame = null
  }

  /**
   * Initialize the audio engine
   * Must be called after user interaction
   */
  async init() {
    if (this.initialized) return

    try {
      await Tone.start()
      this.context = Tone.getContext()

      // Create master gain and analyser
      this.masterGain = new Tone.Gain(0.7).toDestination()
      this.analyser = new Tone.Analyser('fft', 2048)
      this.masterGain.connect(this.analyser)

      // Initialize analysis arrays
      this.frequencyData = new Float32Array(this.analyser.size)
      this.waveformData = new Float32Array(this.analyser.size)

      this.initialized = true
      console.log('Audio Engine initialized successfully')
      return true
    } catch (error) {
      console.error('Failed to initialize audio engine:', error)
      return false
    }
  }

  /**
   * Check if audio engine is ready
   */
  isReady() {
    return this.initialized && Tone.context.state === 'running'
  }

  // ====================================
  // Oscillator Management
  // ====================================

  /**
   * Create an oscillator with specified parameters
   * @param {string} id - Unique identifier for the oscillator
   * @param {object} options - Oscillator options (frequency, type, volume)
   */
  createOscillator(id, options = {}) {
    const {
      frequency = 440,
      type = 'sine',
      volume = -12,
    } = options

    if (this.oscillators[id]) {
      this.oscillators[id].dispose()
    }

    const osc = new Tone.Oscillator({
      frequency,
      type,
    }).connect(this.masterGain)

    const gain = new Tone.Gain(Tone.dbToGain(volume)).connect(osc)

    this.oscillators[id] = { osc, gain }
    return this.oscillators[id]
  }

  /**
   * Start an oscillator
   */
  startOscillator(id, time = Tone.now()) {
    if (this.oscillators[id]) {
      this.oscillators[id].osc.start(time)
    }
  }

  /**
   * Stop an oscillator
   */
  stopOscillator(id, time = Tone.now()) {
    if (this.oscillators[id]) {
      this.oscillators[id].osc.stop(time)
    }
  }

  /**
   * Update oscillator parameters
   */
  updateOscillator(id, params) {
    if (!this.oscillators[id]) return

    const { osc, gain } = this.oscillators[id]

    if (params.frequency !== undefined) {
      osc.frequency.rampTo(params.frequency, 0.1)
    }
    if (params.type !== undefined) {
      osc.type = params.type
    }
    if (params.volume !== undefined) {
      gain.gain.rampTo(Tone.dbToGain(params.volume), 0.1)
    }
  }

  // ====================================
  // Filter Management
  // ====================================

  /**
   * Create a filter
   * @param {string} id - Unique identifier
   * @param {object} options - Filter options
   */
  createFilter(id, options = {}) {
    const {
      type = 'lowpass',
      frequency = 1000,
      Q = 1,
      gain = 0,
    } = options

    if (this.filters[id]) {
      this.filters[id].dispose()
    }

    let filter
    if (type === 'peaking' || type === 'lowshelf' || type === 'highshelf') {
      filter = new Tone.EQ3({
        low: type === 'lowshelf' ? gain : 0,
        mid: type === 'peaking' ? gain : 0,
        high: type === 'highshelf' ? gain : 0,
      })
    } else {
      filter = new Tone.Filter({
        type,
        frequency,
        Q,
      })
    }

    this.filters[id] = filter
    return filter
  }

  /**
   * Create a parametric EQ
   */
  createEQ(id, bands = []) {
    const eq = new Tone.EQ3()
    this.filters[id] = eq
    return eq
  }

  /**
   * Update filter parameters
   */
  updateFilter(id, params) {
    if (!this.filters[id]) return

    const filter = this.filters[id]

    if (params.frequency !== undefined) {
      filter.frequency.rampTo(params.frequency, 0.05)
    }
    if (params.Q !== undefined) {
      filter.Q.rampTo(params.Q, 0.05)
    }
    if (params.gain !== undefined && filter.gain) {
      filter.gain.rampTo(params.gain, 0.05)
    }
  }

  // ====================================
  // Dynamics Processing
  // ====================================

  /**
   * Create a compressor
   */
  createCompressor(id, options = {}) {
    const {
      threshold = -24,
      ratio = 4,
      attack = 0.003,
      release = 0.25,
      knee = 30,
    } = options

    if (this.effects[id]) {
      this.effects[id].dispose()
    }

    const compressor = new Tone.Compressor({
      threshold,
      ratio,
      attack,
      release,
      knee,
    })

    this.effects[id] = compressor
    return compressor
  }

  /**
   * Update compressor parameters
   */
  updateCompressor(id, params) {
    if (!this.effects[id]) return

    const comp = this.effects[id]

    if (params.threshold !== undefined) {
      comp.threshold.rampTo(params.threshold, 0.05)
    }
    if (params.ratio !== undefined) {
      comp.ratio.rampTo(params.ratio, 0.05)
    }
    if (params.attack !== undefined) {
      comp.attack.rampTo(params.attack, 0.05)
    }
    if (params.release !== undefined) {
      comp.release.rampTo(params.release, 0.05)
    }
    if (params.knee !== undefined) {
      comp.knee.rampTo(params.knee, 0.05)
    }
  }

  // ====================================
  // Effects Processing
  // ====================================

  /**
   * Create reverb effect
   */
  createReverb(id, options = {}) {
    const {
      decay = 1.5,
      preDelay = 0.01,
      wet = 0.3,
    } = options

    if (this.effects[id]) {
      this.effects[id].dispose()
    }

    const reverb = new Tone.Reverb({
      decay,
      preDelay,
      wet,
    })

    this.effects[id] = reverb
    return reverb
  }

  /**
   * Create delay effect
   */
  createDelay(id, options = {}) {
    const {
      delayTime = 0.25,
      feedback = 0.5,
      wet = 0.3,
    } = options

    if (this.effects[id]) {
      this.effects[id].dispose()
    }

    const delay = new Tone.FeedbackDelay({
      delayTime,
      feedback,
      wet,
    })

    this.effects[id] = delay
    return delay
  }

  /**
   * Create distortion effect
   */
  createDistortion(id, options = {}) {
    const {
      distortion = 0.4,
      wet = 0.5,
    } = options

    if (this.effects[id]) {
      this.effects[id].dispose()
    }

    const dist = new Tone.Distortion({
      distortion,
      wet,
    })

    this.effects[id] = dist
    return dist
  }

  // ====================================
  // Analysis & Visualization
  // ====================================

  /**
   * Get current frequency data
   * @returns {Float32Array}
   */
  getFrequencyData() {
    if (!this.analyser) return null
    return this.analyser.getValue()
  }

  /**
   * Get current waveform data
   * @returns {Float32Array}
   */
  getWaveformData() {
    if (!this.analyser) return null
    this.analyser.type = 'waveform'
    const data = this.analyser.getValue()
    this.analyser.type = 'fft'
    return data
  }

  /**
   * Start continuous analysis
   * @param {Function} callback - Called with frequency and waveform data
   */
  startAnalysis(callback) {
    const analyze = () => {
      if (!this.analyser) return

      const frequencyData = this.getFrequencyData()
      const waveformData = this.getWaveformData()

      callback({ frequencyData, waveformData })

      this.animationFrame = requestAnimationFrame(analyze)
    }

    analyze()
  }

  /**
   * Stop continuous analysis
   */
  stopAnalysis() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame)
      this.animationFrame = null
    }
  }

  /**
   * Calculate RMS level
   */
  getRMSLevel() {
    const waveform = this.getWaveformData()
    if (!waveform) return 0

    let sum = 0
    for (let i = 0; i < waveform.length; i++) {
      sum += waveform[i] * waveform[i]
    }
    return Math.sqrt(sum / waveform.length)
  }

  // ====================================
  // Player Management
  // ====================================

  /**
   * Create an audio player for samples
   */
  createPlayer(id, url) {
    return new Promise((resolve, reject) => {
      const player = new Tone.Player({
        url,
        onload: () => resolve(player),
        onerror: (error) => reject(error),
      }).connect(this.masterGain)

      this.effects[id] = player
    })
  }

  /**
   * Create a sample player with controls
   */
  createSampler(id, samples) {
    const sampler = new Tone.Sampler({
      urls: samples,
      onload: () => {
        console.log(`Sampler ${id} loaded`)
      },
    }).connect(this.masterGain)

    this.effects[id] = sampler
    return sampler
  }

  // ====================================
  // Master Controls
  // ====================================

  /**
   * Set master volume
   * @param {number} db - Volume in decibels
   */
  setMasterVolume(db) {
    if (this.masterGain) {
      this.masterGain.gain.rampTo(Tone.dbToGain(db), 0.1)
    }
  }

  /**
   * Get master volume
   * @returns {number} Volume in decibels
   */
  getMasterVolume() {
    if (this.masterGain) {
      return Tone.gainToDb(this.masterGain.gain.value)
    }
    return -Infinity
  }

  /**
   * Mute/unmute master output
   */
  toggleMute() {
    if (this.masterGain) {
      this.masterGain.mute = !this.masterGain.mute
      return this.masterGain.mute
    }
    return false
  }

  // ====================================
  // Utility Methods
  // ====================================

  /**
   * Convert frequency to MIDI note number
   */
  frequencyToMidi(frequency) {
    return Tone.Frequency(frequency).toMidi()
  }

  /**
   * Convert MIDI note to frequency
   */
  midiToFrequency(midi) {
    return Tone.Frequency(midi, 'midi').toFrequency()
  }

  /**
   * Convert note name to frequency
   */
  noteToFrequency(note) {
    return Tone.Frequency(note).toFrequency()
  }

  /**
   * Get current time in transport
   */
  now() {
    return Tone.now()
  }

  /**
   * Dispose of a specific audio node
   */
  dispose(id) {
    if (this.oscillators[id]) {
      this.oscillators[id].osc.dispose()
      this.oscillators[id].gain.dispose()
      delete this.oscillators[id]
    }
    if (this.filters[id]) {
      this.filters[id].dispose()
      delete this.filters[id]
    }
    if (this.effects[id]) {
      this.effects[id].dispose()
      delete this.effects[id]
    }
  }

  /**
   * Clean up all audio resources
   */
  cleanup() {
    this.stopAnalysis()

    Object.keys(this.oscillators).forEach(id => this.dispose(id))
    Object.keys(this.filters).forEach(id => this.dispose(id))
    Object.keys(this.effects).forEach(id => this.dispose(id))

    if (this.masterGain) {
      this.masterGain.dispose()
    }
    if (this.analyser) {
      this.analyser.dispose()
    }

    this.initialized = false
  }
}

// Create singleton instance
const audioEngine = new AudioEngine()

export default audioEngine
