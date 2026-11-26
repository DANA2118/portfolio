import { useEffect, useRef } from 'react'

function useKeyboardControls() {
  const keys = useRef<Record<string, boolean>>({})

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      keys.current[event.code] = true
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      keys.current[event.code] = false
    }

    const handleBlur = () => {
      keys.current = {}
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [])

  return keys
}

export default useKeyboardControls