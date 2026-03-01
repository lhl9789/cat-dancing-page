import { useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import useAnimation from './hooks/useAnimation';
import './styles/global.css';

function App() {
  const {
    isPlaying,
    currentMove,
    speed,
    danceMoves,
    togglePlay,
    nextMove,
    setCurrentMove,
    changeSpeed,
  } = useAnimation();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        nextMove();
      }
    },
    [togglePlay, nextMove]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} currentMove={currentMove} speed={speed} />
      <AnimationControls
        isPlaying={isPlaying}
        currentMove={currentMove}
        speed={speed}
        danceMoves={danceMoves}
        onTogglePlay={togglePlay}
        onNextMove={nextMove}
        onSelectMove={setCurrentMove}
        onChangeSpeed={changeSpeed}
      />
    </Layout>
  );
}

export default App;
