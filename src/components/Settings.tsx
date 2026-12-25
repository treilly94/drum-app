import { Box, Button, FormControl, FormLabel, Switch, TextField, Typography } from '@mui/material';
import { DRUMS } from '../composables/drums';
import type { Settings as ISettings } from '../types';

interface SettingsProps {
  settings: ISettings;
  onChange: React.Dispatch<React.SetStateAction<ISettings>>;
}

export default function Settings({ settings, onChange }: SettingsProps) {
  const update = (patch: Partial<ISettings>) => onChange((prev) => ({ ...prev, ...patch }));

  const toggleDrum = (id: string) =>
    onChange((prev) => ({
      ...prev,
      drumIds: prev.drumIds.includes(id)
        ? prev.drumIds.filter((drumId) => drumId !== id)
        : [...prev.drumIds, id],
    }));

  const toggleSticking = () => onChange((prev) => ({ ...prev, sticking: !prev.sticking }));

  const isSheet = settings.mode === 'sheet';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6">Settings</Typography>

      {isSheet ? (
        <>
          <FormControl fullWidth>
            <FormLabel>BPM</FormLabel>
            <TextField
              type="number"
              slotProps={{ htmlInput: { min: 20, max: 300 } }}
              value={settings.bpm}
              onChange={(event) => {
                const value = Math.max(20, Math.min(300, Number(event.target.value) || 20));
                update({ bpm: value });
              }}
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>Bars</FormLabel>
            <TextField
              type="number"
              slotProps={{ htmlInput: { min: 1, max: 64 } }}
              value={settings.bars}
              onChange={(event) => {
                const value = Math.max(1, Math.min(64, Number(event.target.value) || 1));
                update({ bars: value });
              }}
            />
          </FormControl>
        </>
      ) : (
        <FormControl fullWidth>
          <FormLabel>Seconds per card</FormLabel>
          <TextField
            type="number"
            slotProps={{ htmlInput: { min: 1, max: 10 } }}
            value={settings.cardSeconds}
            onChange={(event) => {
              const value = Math.max(1, Math.min(10, Number(event.target.value) || 1));
              update({ cardSeconds: value });
            }}
          />
        </FormControl>
      )}

      <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 1 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend">Drum kits</FormLabel>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {DRUMS.map((drum) => {
              const selected = settings.drumIds.includes(drum.id);
              return (
                <Button
                  key={drum.id}
                  size="small"
                  onClick={() => toggleDrum(drum.id)}
                  variant={selected ? 'contained' : 'outlined'}
                  sx={{ minWidth: 48, minHeight: 48, px: 2 }}
                >
                  {drum.label}
                </Button>
              );
            })}
          </Box>
        </FormControl>

        <FormControl component="fieldset">
          <FormLabel component="legend">Sticking</FormLabel>
          <Switch checked={settings.sticking} onChange={toggleSticking} />
        </FormControl>
      </Box>
    </Box>
  );
}
