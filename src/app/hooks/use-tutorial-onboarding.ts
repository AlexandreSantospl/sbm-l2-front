import {
  TUTORIAL_STORAGE_KEY,
  TUTORIAL_VIDEO_URL,
} from '@/app/constants/tutorial'
import { useEffect, useState } from 'react'

export function useTutorialOnboarding() {
  const [isTutorialOpen, setIsTutorialOpen] = useState(false)

  useEffect(() => {
    const hasSeenTutorialPrompt =
      window.localStorage.getItem(TUTORIAL_STORAGE_KEY)

    if (!hasSeenTutorialPrompt) {
      setIsTutorialOpen(true)
    }
  }, [])

  const dismissTutorialPrompt = () => {
    window.localStorage.setItem(TUTORIAL_STORAGE_KEY, 'true')
    setIsTutorialOpen(false)
  }

  const acceptTutorialPrompt = () => {
    dismissTutorialPrompt()
    window.open(TUTORIAL_VIDEO_URL, '_blank', 'noopener,noreferrer')
  }

  return {
    isTutorialOpen,
    dismissTutorialPrompt,
    acceptTutorialPrompt,
  }
}
