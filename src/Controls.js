import { useState, useEffect } from 'react'

export default function useCarControls() {
  const [keys, setKeys] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
  })

  useEffect(() => {
    const down = (e) => {
      if (e.key === 'w' || e.key === 'ArrowUp') keys.forward = true
      if (e.key === 's' || e.key === 'ArrowDown') keys.backward = true
      if (e.key === 'a' || e.key === 'ArrowLeft') keys.left = true
      if (e.key === 'd' || e.key === 'ArrowRight') keys.right = true
      setKeys({ ...keys })
    }

    const up = (e) => {
      if (e.key === 'w' || e.key === 'ArrowUp') keys.forward = false
      if (e.key === 's' || e.key === 'ArrowDown') keys.backward = false
      if (e.key === 'a' || e.key === 'ArrowLeft') keys.left = false
      if (e.key === 'd' || e.key === 'ArrowRight') keys.right = false
      setKeys({ ...keys })
    }

    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  return keys
}
