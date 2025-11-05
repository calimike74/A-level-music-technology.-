/**
 * audioVisualization.js
 * Utilities for rendering audio visualizations using Canvas API
 */

/**
 * Draw a frequency spectrum analyzer
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {Float32Array} frequencyData - FFT frequency data
 * @param {object} options - Drawing options
 */
export function drawFrequencySpectrum(ctx, frequencyData, options = {}) {
  const {
    width = ctx.canvas.width,
    height = ctx.canvas.height,
    barColor = '#3b82f6',
    backgroundColor = '#1f2937',
    gridColor = 'rgba(255, 255, 255, 0.1)',
    showGrid = true,
    barGap = 2,
    minDb = -100,
    maxDb = 0,
  } = options

  // Clear canvas
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, width, height)

  if (!frequencyData || frequencyData.length === 0) return

  // Draw grid if enabled
  if (showGrid) {
    drawGrid(ctx, width, height, gridColor)
  }

  // Calculate bar width
  const barWidth = (width / frequencyData.length) - barGap

  // Draw frequency bars
  for (let i = 0; i < frequencyData.length; i++) {
    const value = frequencyData[i]
    const normalizedValue = Math.max(0, (value - minDb) / (maxDb - minDb))
    const barHeight = normalizedValue * height

    const x = i * (barWidth + barGap)
    const y = height - barHeight

    // Create gradient for bars
    const gradient = ctx.createLinearGradient(0, y, 0, height)
    gradient.addColorStop(0, barColor)
    gradient.addColorStop(1, adjustColorBrightness(barColor, 0.5))

    ctx.fillStyle = gradient
    ctx.fillRect(x, y, barWidth, barHeight)
  }
}

/**
 * Draw a waveform visualization
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {Float32Array} waveformData - Time-domain waveform data
 * @param {object} options - Drawing options
 */
export function drawWaveform(ctx, waveformData, options = {}) {
  const {
    width = ctx.canvas.width,
    height = ctx.canvas.height,
    lineColor = '#3b82f6',
    backgroundColor = '#1f2937',
    lineWidth = 2,
    showZeroLine = true,
    zeroLineColor = 'rgba(255, 255, 255, 0.3)',
  } = options

  // Clear canvas
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, width, height)

  if (!waveformData || waveformData.length === 0) return

  // Draw zero line
  if (showZeroLine) {
    ctx.strokeStyle = zeroLineColor
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()
  }

  // Draw waveform
  ctx.strokeStyle = lineColor
  ctx.lineWidth = lineWidth
  ctx.beginPath()

  const sliceWidth = width / waveformData.length
  let x = 0

  for (let i = 0; i < waveformData.length; i++) {
    const value = waveformData[i]
    const y = (value + 1) / 2 * height // Normalize from [-1, 1] to [0, height]

    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }

    x += sliceWidth
  }

  ctx.stroke()
}

/**
 * Draw a spectrogram (frequency over time)
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {Array<Float32Array>} spectrogramData - Array of frequency data over time
 * @param {object} options - Drawing options
 */
export function drawSpectrogram(ctx, spectrogramData, options = {}) {
  const {
    width = ctx.canvas.width,
    height = ctx.canvas.height,
    colormap = 'viridis',
  } = options

  if (!spectrogramData || spectrogramData.length === 0) return

  const sliceWidth = width / spectrogramData.length
  const binHeight = height / spectrogramData[0].length

  for (let i = 0; i < spectrogramData.length; i++) {
    const slice = spectrogramData[i]

    for (let j = 0; j < slice.length; j++) {
      const value = Math.max(0, Math.min(1, (slice[j] + 100) / 100))
      const color = getColormapColor(value, colormap)

      ctx.fillStyle = color
      ctx.fillRect(
        i * sliceWidth,
        height - (j + 1) * binHeight,
        sliceWidth,
        binHeight
      )
    }
  }
}

/**
 * Draw a circular meter (VU meter style)
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} value - Meter value (0-1)
 * @param {object} options - Drawing options
 */
export function drawCircularMeter(ctx, value, options = {}) {
  const {
    x = ctx.canvas.width / 2,
    y = ctx.canvas.height / 2,
    radius = Math.min(ctx.canvas.width, ctx.canvas.height) / 3,
    startAngle = -Math.PI / 2,
    endAngle = Math.PI / 2,
    backgroundColor = '#1f2937',
    meterColor = '#3b82f6',
    dangerColor = '#ef4444',
    dangerThreshold = 0.8,
    lineWidth = 20,
    showValue = true,
  } = options

  const angle = startAngle + (endAngle - startAngle) * value

  // Draw background arc
  ctx.strokeStyle = backgroundColor
  ctx.lineWidth = lineWidth
  ctx.beginPath()
  ctx.arc(x, y, radius, startAngle, endAngle)
  ctx.stroke()

  // Draw meter arc
  const color = value > dangerThreshold ? dangerColor : meterColor
  ctx.strokeStyle = color
  ctx.lineWidth = lineWidth
  ctx.beginPath()
  ctx.arc(x, y, radius, startAngle, angle)
  ctx.stroke()

  // Draw value text
  if (showValue) {
    ctx.fillStyle = '#ffffff'
    ctx.font = `bold ${radius / 3}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`${Math.round(value * 100)}%`, x, y)
  }
}

/**
 * Draw a stereo meter
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} leftLevel - Left channel level (0-1)
 * @param {number} rightLevel - Right channel level (0-1)
 * @param {object} options - Drawing options
 */
export function drawStereoMeter(ctx, leftLevel, rightLevel, options = {}) {
  const {
    width = ctx.canvas.width,
    height = ctx.canvas.height,
    backgroundColor = '#1f2937',
    meterColor = '#10b981',
    peakColor = '#ef4444',
    peakThreshold = 0.9,
    gap = 10,
    showLabels = true,
  } = options

  const meterHeight = (height - gap) / 2

  // Clear background
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, width, height)

  // Draw left channel
  drawLevelMeter(ctx, leftLevel, {
    x: 0,
    y: 0,
    width,
    height: meterHeight,
    meterColor,
    peakColor,
    peakThreshold,
    label: showLabels ? 'L' : null,
  })

  // Draw right channel
  drawLevelMeter(ctx, rightLevel, {
    x: 0,
    y: meterHeight + gap,
    width,
    height: meterHeight,
    meterColor,
    peakColor,
    peakThreshold,
    label: showLabels ? 'R' : null,
  })
}

/**
 * Draw a single level meter
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} level - Level value (0-1)
 * @param {object} options - Drawing options
 */
export function drawLevelMeter(ctx, level, options = {}) {
  const {
    x = 0,
    y = 0,
    width = ctx.canvas.width,
    height = 20,
    meterColor = '#10b981',
    peakColor = '#ef4444',
    peakThreshold = 0.9,
    backgroundColor = '#374151',
    label = null,
  } = options

  // Draw background
  ctx.fillStyle = backgroundColor
  ctx.fillRect(x, y, width, height)

  // Draw meter level
  const meterWidth = width * level
  const color = level > peakThreshold ? peakColor : meterColor

  ctx.fillStyle = color
  ctx.fillRect(x, y, meterWidth, height)

  // Draw label
  if (label) {
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 12px sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, x + 5, y + height / 2)
  }
}

/**
 * Draw a frequency response curve
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {Array} points - Array of {frequency, gain} objects
 * @param {object} options - Drawing options
 */
export function drawFrequencyResponse(ctx, points, options = {}) {
  const {
    width = ctx.canvas.width,
    height = ctx.canvas.height,
    lineColor = '#3b82f6',
    backgroundColor = '#1f2937',
    gridColor = 'rgba(255, 255, 255, 0.1)',
    lineWidth = 3,
    minFreq = 20,
    maxFreq = 20000,
    minGain = -24,
    maxGain = 24,
    showGrid = true,
    showLabels = true,
  } = options

  // Clear canvas
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, width, height)

  // Draw grid
  if (showGrid) {
    drawFrequencyGrid(ctx, width, height, minFreq, maxFreq, minGain, maxGain, gridColor)
  }

  if (!points || points.length === 0) return

  // Draw frequency response curve
  ctx.strokeStyle = lineColor
  ctx.lineWidth = lineWidth
  ctx.beginPath()

  points.forEach((point, i) => {
    const x = frequencyToX(point.frequency, minFreq, maxFreq, width)
    const y = gainToY(point.gain, minGain, maxGain, height)

    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })

  ctx.stroke()

  // Draw labels
  if (showLabels) {
    drawFrequencyLabels(ctx, width, height, minFreq, maxFreq, minGain, maxGain)
  }
}

// ====================================
// Helper Functions
// ====================================

/**
 * Draw a grid on the canvas
 */
function drawGrid(ctx, width, height, color, divisions = 8) {
  ctx.strokeStyle = color
  ctx.lineWidth = 1

  const xStep = width / divisions
  const yStep = height / divisions

  for (let i = 0; i <= divisions; i++) {
    // Vertical lines
    ctx.beginPath()
    ctx.moveTo(i * xStep, 0)
    ctx.lineTo(i * xStep, height)
    ctx.stroke()

    // Horizontal lines
    ctx.beginPath()
    ctx.moveTo(0, i * yStep)
    ctx.lineTo(width, i * yStep)
    ctx.stroke()
  }
}

/**
 * Draw frequency grid with logarithmic scale
 */
function drawFrequencyGrid(ctx, width, height, minFreq, maxFreq, minGain, maxGain, color) {
  ctx.strokeStyle = color
  ctx.lineWidth = 1

  // Frequency lines (logarithmic)
  const frequencies = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000]
  frequencies.forEach(freq => {
    if (freq >= minFreq && freq <= maxFreq) {
      const x = frequencyToX(freq, minFreq, maxFreq, width)
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
  })

  // Gain lines
  const gains = [-24, -18, -12, -6, 0, 6, 12, 18, 24]
  gains.forEach(gain => {
    if (gain >= minGain && gain <= maxGain) {
      const y = gainToY(gain, minGain, maxGain, height)
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  })
}

/**
 * Draw frequency and gain labels
 */
function drawFrequencyLabels(ctx, width, height, minFreq, maxFreq, minGain, maxGain) {
  ctx.fillStyle = '#ffffff'
  ctx.font = '10px sans-serif'
  ctx.textAlign = 'center'

  // Frequency labels
  const frequencies = [20, 100, 1000, 10000]
  frequencies.forEach(freq => {
    if (freq >= minFreq && freq <= maxFreq) {
      const x = frequencyToX(freq, minFreq, maxFreq, width)
      const label = freq >= 1000 ? `${freq / 1000}k` : freq
      ctx.fillText(label, x, height - 5)
    }
  })

  // Gain labels
  ctx.textAlign = 'right'
  const gains = [-12, 0, 12]
  gains.forEach(gain => {
    if (gain >= minGain && gain <= maxGain) {
      const y = gainToY(gain, minGain, maxGain, height)
      ctx.fillText(`${gain}dB`, width - 5, y)
    }
  })
}

/**
 * Convert frequency to X coordinate (logarithmic)
 */
function frequencyToX(frequency, minFreq, maxFreq, width) {
  const minLog = Math.log10(minFreq)
  const maxLog = Math.log10(maxFreq)
  const freqLog = Math.log10(frequency)
  return ((freqLog - minLog) / (maxLog - minLog)) * width
}

/**
 * Convert gain to Y coordinate (linear)
 */
function gainToY(gain, minGain, maxGain, height) {
  return height - ((gain - minGain) / (maxGain - minGain)) * height
}

/**
 * Get color from colormap
 */
function getColormapColor(value, colormap = 'viridis') {
  const colormaps = {
    viridis: [
      [68, 1, 84],
      [59, 82, 139],
      [33, 145, 140],
      [94, 201, 98],
      [253, 231, 37],
    ],
    plasma: [
      [13, 8, 135],
      [126, 3, 168],
      [204, 71, 120],
      [248, 149, 64],
      [240, 249, 33],
    ],
    inferno: [
      [0, 0, 4],
      [87, 16, 110],
      [188, 55, 84],
      [249, 142, 9],
      [252, 255, 164],
    ],
  }

  const colors = colormaps[colormap] || colormaps.viridis
  const index = Math.floor(value * (colors.length - 1))
  const nextIndex = Math.min(index + 1, colors.length - 1)
  const t = (value * (colors.length - 1)) - index

  const [r1, g1, b1] = colors[index]
  const [r2, g2, b2] = colors[nextIndex]

  const r = Math.round(r1 + (r2 - r1) * t)
  const g = Math.round(g1 + (g2 - g1) * t)
  const b = Math.round(b1 + (b2 - b1) * t)

  return `rgb(${r}, ${g}, ${b})`
}

/**
 * Adjust color brightness
 */
function adjustColorBrightness(color, factor) {
  // Simple brightness adjustment
  const hex = color.replace('#', '')
  const r = Math.max(0, Math.min(255, parseInt(hex.substr(0, 2), 16) * factor))
  const g = Math.max(0, Math.min(255, parseInt(hex.substr(2, 2), 16) * factor))
  const b = Math.max(0, Math.min(255, parseInt(hex.substr(4, 2), 16) * factor))

  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
}

export default {
  drawFrequencySpectrum,
  drawWaveform,
  drawSpectrogram,
  drawCircularMeter,
  drawStereoMeter,
  drawLevelMeter,
  drawFrequencyResponse,
}
