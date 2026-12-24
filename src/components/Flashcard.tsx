import { Box, Button, Card, Typography } from '@mui/material';
import { useEffect, useRef } from 'react';
import { drawMusic } from '../composables/drawMusic';
import { generateFlashcard } from '../composables/generateMusic';
import type { Settings } from '../types';

interface FlashcardProps {
  settings: Settings;
}

export default function Flashcard({ settings }: FlashcardProps) {
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (!el) return;
    drawMusic(el, generateFlashcard(settings));
  }, [settings]);

  const handleNext = () => {
    const el = outputRef.current;
    if (!el) return;
    drawMusic(el, generateFlashcard(settings));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        width: '100%',
        height: '100%',
        m: 0,
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: '100%',
          minHeight: 0,
          flex: 1,
          bgcolor: 'background.paper',
          borderRadius: 2,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          ref={outputRef}
          id="flashcard-output"
          sx={{
            width: '100%',
            maxHeight: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'background.paper',
            borderRadius: 1,
          }}
        />
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 1 }}>
          One random 4-semiquaver group — tap “Next” for another
        </Typography>
      </Card>
      <Button
        variant="contained"
        onClick={handleNext}
        size="large"
        fullWidth
        sx={{ minWidth: 48, minHeight: 48 }}
      >
        Next
      </Button>
    </Box>
  );
}
