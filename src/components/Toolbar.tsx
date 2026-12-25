import { Pause, PlayArrow, Refresh, Settings as SettingsIcon } from '@mui/icons-material';
import {
  AppBar,
  Box,
  IconButton,
  Toolbar as MuiToolbar,
  Paper,
  Popover,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import type { Mode, Settings } from '../types';
import SettingsContent from './Settings';

interface ToolbarProps {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  playing: boolean;
  togglePlay: () => void;
  beat: number;
  onReload: () => void;
}

export default function Toolbar({
  settings,
  setSettings,
  playing,
  togglePlay,
  beat,
  onReload,
}: ToolbarProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleModeChange = (_event: React.MouseEvent<HTMLElement>, value: Mode | null) => {
    // Ignore clicks on the already-selected button (exclusive group passes null)
    if (value) {
      setSettings((prev) => ({ ...prev, mode: value }));
    }
  };

  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', p: 1 }}>
      <AppBar position="static" color="inherit" elevation={3} sx={{ borderRadius: 2, m: 1 }}>
        <MuiToolbar
          sx={{ justifyContent: 'center', gap: 1, minHeight: 56, flexWrap: 'wrap', py: 0.5 }}
        >
          <IconButton size="large" color="inherit" onClick={togglePlay} aria-label="Play / pause">
            {playing ? <Pause fontSize="large" /> : <PlayArrow fontSize="large" />}
          </IconButton>

          <Box sx={{ mx: 1, minWidth: 44, textAlign: 'center' }}>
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

          {settings.mode !== 'flashcard' && (
            <IconButton size="large" color="inherit" onClick={onReload} aria-label="Reload music">
              <Refresh fontSize="large" />
            </IconButton>
          )}

          <ToggleButtonGroup
            exclusive
            value={settings.mode}
            onChange={handleModeChange}
            aria-label="Output mode"
            sx={{
              mx: 1,
              p: 0.5,
              borderRadius: 999,
              bgcolor: 'rgba(0, 0, 0, 0.06)',
              '& .MuiToggleButtonGroup-grouped': {
                px: 2,
                border: 0,
                minHeight: 48,
                color: 'text.primary',
                fontWeight: 'bold',
                '&:hover': {
                  bgcolor: 'rgba(0, 0, 0, 0.04)',
                },
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    bgcolor: 'primary.main',
                  },
                },
              },
              '& .MuiToggleButtonGroup-firstButton': {
                borderTopLeftRadius: 999,
                borderBottomLeftRadius: 999,
              },
              '& .MuiToggleButtonGroup-lastButton': {
                borderTopRightRadius: 999,
                borderBottomRightRadius: 999,
                marginLeft: 0.5,
                borderLeft: 0,
              },
            }}
          >
            <ToggleButton value="sheet" aria-label="Sheet Music">
              Sheet Music
            </ToggleButton>
            <ToggleButton value="flashcard" aria-label="Flashcards">
              Flashcards
            </ToggleButton>
          </ToggleButtonGroup>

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
  );
}
