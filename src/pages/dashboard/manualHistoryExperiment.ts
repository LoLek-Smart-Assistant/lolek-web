const experimentKey = 'manual_history_v1'

type Variant = 'a' | 'b'
type ExperimentEvent = 'manual_editor_viewed' | 'manual_match_saved' | 'match_history_viewed'

export function getManualHistoryExperiment() {
  const preview = new URLSearchParams(window.location.search).get('variant')
  if (preview === 'a' || preview === 'b') return { variant: preview, enrolled: false } as const

  try {
    const stored = window.localStorage.getItem(experimentKey)
    if (stored === 'a' || stored === 'b') return { variant: stored, enrolled: true } as const

    const variant = Math.random() < 0.5 ? 'a' : 'b'
    window.localStorage.setItem(experimentKey, variant)
    return { variant, enrolled: true } as const
  } catch {
    return { variant: undefined, enrolled: false } as const
  }
}

export function trackManualHistoryExperiment(variant: Variant | undefined, event: ExperimentEvent) {
  if (!variant) return

  try {
    window.clarity?.('set', experimentKey, variant)
    window.clarity?.('event', event)
  } catch (error) {
    console.warn('Could not send the experiment event to Clarity:', error)
  }
}
