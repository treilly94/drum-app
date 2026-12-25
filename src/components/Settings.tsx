import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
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

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6">Settings</Typography>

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
        <FormLabel>Bars (groups)</FormLabel>
        <TextField
          type="number"
          slotProps={{ htmlInput: { min: 1, max: 64 } }}
          value={settings.groups}
          onChange={(event) => {
            const value = Math.max(1, Math.min(64, Number(event.target.value) || 1));
            update({ groups: value });
          }}
        />
      </FormControl>

      <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 1 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend">Drum kits</FormLabel>
          <Grid container spacing={1}>
            {DRUMS.map((drum) => (
              <Grid size={{ xs: 6, md: 3 }} key={drum.id}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={settings.drumIds.includes(drum.id)}
                      onChange={() => toggleDrum(drum.id)}
                      size="small"
                      sx={{ minWidth: 48, minHeight: 48 }}
                    />
                  }
                  label={drum.label}
                  labelPlacement="top"
                />
              </Grid>
            ))}
          </Grid>
        </FormControl>

        <FormControl component="fieldset">
          <FormLabel component="legend">Sticking</FormLabel>
          <FormControlLabel
            control={<Switch checked={settings.sticking} onChange={toggleSticking} />}
            label="R/L hand indicators"
            labelPlacement="top"
          />
        </FormControl>
      </Box>
    </Box>
  );
}
