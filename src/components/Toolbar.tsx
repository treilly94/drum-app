import { useState } from 'react'
import {
  AppBar,
  Box,
  IconButton,
  Paper,
  Popover,
  Toolbar as MuiToolbar,
  Typography,
} from '@mui/material'
import { Pause, PlayArrow, Refresh, Settings as SettingsIcon } from '@mui/icons-material'
import type { Settings } from '../types'
import SettingsContent from './Settings'

interface ToolbarProps {
  settings: Settings
  setSettings: React.Dispatch<React.SetStateAction<Settings>>
  playing: boolean
  togglePlay: () => void
  beat: number
  onReload: () => void
}

export default function Toolbar({
  settings,
  setSettings,
  playing,
  togglePlay,
  beat,
  onReload,
}: ToolbarProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', p: 1 }}>
      <AppBar position="static" color="inherit" elevation={3} sx={{ borderRadius: 2, m: 1 }}>
        <MuiToolbar sx={{ justifyContent: 'center', minHeight: 56 }}>
          <IconButton
            size="large"
            color="inherit"
            onClick={togglePlay}
            aria-label="Play / pause"
          >
            {playing ? <Pause fontSize="large" /> : <PlayArrow fontSize="large" />}
          </IconButton>

          <Box sx={{ mx: 2, minWidth: 44, textAlign: 'center' }}>
            <Typography
              variant="body2"
              component="span"
              sx={{
                fontFamily: 'monospace',
                fontSize: 20,
                fontWeight: 'bold',
              }}
            >
              {beat}
            </Typography>
          </Box>

          <IconButton
            size="large"
            color="inherit"
            onClick={onReload}
            aria-label="Reload music"
          >
            <Refresh fontSize="large" />
          </IconButton>

          <IconButton
            size="large"
            color="inherit"
            onClick={(event) => setAnchorEl(event.currentTarget)}
            aria-label="Open settings"
          >
            <SettingsIcon fontSize="large" />
          </IconButton>

          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            transformOrigin={{ vertical: 'top', horizontal: 'center' }}
          >
            <Paper elevation={3} sx={{ p: 2, minWidth: 340 }}>
              <SettingsContent settings={settings} onChange={setSettings} />
            </Paper>
          </Popover>
        </MuiToolbar>
      </AppBar>
    </Box>
  )
}
