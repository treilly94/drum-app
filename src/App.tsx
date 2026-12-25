import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { useState } from 'react';
import Flashcard from './components/Flashcard';
import SheetMusic from './components/SheetMusic';
import Toolbar from './components/Toolbar';
import { DEFAULT_SETTINGS } from './composables/drums';
import { theme } from './theme/theme';
import type { Settings } from './types';

export default function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [playing, setPlaying] = useState(false);
  const beat = settings.mode === 'sheet' ? settings.bpm : settings.cardSeconds;

  const togglePlay = () => setPlaying((playing) => !playing);
  // New object identity triggers the [settings] effect deps in the output components
  const handleReload = () => setSettings((prev) => ({ ...prev }));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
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
            p: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {settings.mode === 'sheet' ? (
            <SheetMusic settings={settings} />
          ) : (
            <Flashcard settings={settings} />
          )}
        </Box>
      </div>
    </ThemeProvider>
  );
}
