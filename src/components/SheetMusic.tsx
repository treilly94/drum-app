import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'
import { generateMusic } from '../composables/generateMusic'
import { drawMusic } from '../composables/drawMusic'
import type { Settings } from '../types'

interface SheetMusicProps {
  settings: Settings
  reloadKey: number
}

export default function SheetMusic({ settings, reloadKey }: SheetMusicProps) {
  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = outputRef.current
    if (!el) return
    drawMusic(el, generateMusic(settings))
  }, [settings, reloadKey])

  return (
    <Box
      ref={outputRef}
      component="main"
      id="output"
      className="Music Current"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.paper',
        p: 1,
        borderRadius: 2,
        width: '100%',
        maxWidth: 800,
        minHeight: 320,
        overflowX: 'auto',
      }}
    />
  )
}
