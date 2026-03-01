import { useState, useCallback } from 'react';

const DANCE_MOVES = ['bounce', 'sway', 'wiggle', 'spin', 'disco'];

export default function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentMove, setCurrentMove] = useState('disco');
  const [speed, setSpeed] = useState(1);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const nextMove = useCallback(() => {
    setCurrentMove((prev) => {
      const idx = DANCE_MOVES.indexOf(prev);
      return DANCE_MOVES[(idx + 1) % DANCE_MOVES.length];
    });
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  return {
    isPlaying,
    currentMove,
    speed,
    danceMoves: DANCE_MOVES,
    togglePlay,
    nextMove,
    setCurrentMove,
    changeSpeed,
  };
}
