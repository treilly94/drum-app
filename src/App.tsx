import { useState } from 'react'
import { Box, CssBaseline } from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme/theme'
import Toolbar from './components/Toolbar'
import SheetMusic from './components/SheetMusic'
import Flashcard from './components/Flashcard'
import type { Settings } from './types'
import { DEFAULT_SETTINGS } from './composables/drums'

export default function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [playing, setPlaying] = useState(false)
  const beat = 1
  const [reloadKey, setReloadKey] = useState(0)

  const togglePlay = () => setPlaying((playing) => !playing)
  const handleReload = () => setReloadKey((key) => key + 1)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ minHeight: '100vh' }}>
        <Toolbar
          settings={settings}
          setSettings={setSettings}
          playing={playing}
          togglePlay={togglePlay}
          beat={beat}
          onReload={handleReload}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {settings.mode === 'sheet' ? (
            <SheetMusic settings={settings} reloadKey={reloadKey} />
          ) : (
            <Flashcard settings={settings} reloadKey={reloadKey} />
          )}
        </Box>
      </div>
    </ThemeProvider>
  )
}
