import { Box, Button, Card, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { drawMusic } from '../composables/drawMusic';
import { generateFlashcard } from '../composables/generateMusic';
import type { Settings } from '../types';

interface FlashcardProps {
  settings: Settings;
}

export default function Flashcard({ settings }: FlashcardProps) {
  const outputRef = useRef<HTMLDivElement>(null);

  // The current card's ABC source; regenerating it re-renders the notation.
  const [card, setCard] = useState(() => generateFlashcard(settings));

  useEffect(() => {
    setCard(generateFlashcard(settings));
  }, [settings]);

  useEffect(() => {
    const el = outputRef.current;
    if (!el) return;
    drawMusic(el, card);
  }, [card]);

  // Auto-advance: move to the next card after settings.cardSeconds seconds.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setCard(generateFlashcard(settings));
    }, settings.cardSeconds * 1000);
    return () => window.clearTimeout(id);
  }, [settings.cardSeconds, settings]);

  const handleNext = () => {
    setCard(generateFlashcard(settings));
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
          maxWidth: 'min(100%, 420px)',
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
            flex: 1,
            minHeight: '45vh',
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
