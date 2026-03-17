import { useState, useMemo } from 'react';
import AuthScreen from '@/components/AuthScreen';
import ExerciseScreen from '@/components/ExerciseScreen';
import ResultsScreen from '@/components/ResultsScreen';
import { generateFragments, RhythmFragment } from '@/lib/rhythmGenerator';

// Configure your Google Apps Script Web App URL here:
const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxIgd0J-pdJbTB7dwavF_TgFhV8A6JVz7JqXkl0NVAibjwVn2dd2k2KUOI4Ih9kx156Lg/exec';

type AppState = 'auth' | 'exercise' | 'results';

export default function Index() {
  const [state, setState] = useState<AppState>('auth');
  const [studentInfo, setStudentInfo] = useState({ nom: '', cognom: '', grup: '' });
  const [fragments, setFragments] = useState<RhythmFragment[]>([]);
  const [results, setResults] = useState<{ fragmentId: number; correct: boolean }[]>([]);

  const handleStart = (nom: string, cognom: string, grup: string) => {
    setStudentInfo({ nom, cognom, grup });
    setFragments(generateFragments());
    setState('exercise');
  };

  const handleFinish = (res: { fragmentId: number; correct: boolean }[]) => {
    setResults(res);
    setState('results');
  };

  const handleRestart = () => {
    setState('auth');
    setResults([]);
    setFragments([]);
  };

  switch (state) {
    case 'auth':
      return <AuthScreen onStart={handleStart} />;
    case 'exercise':
      return <ExerciseScreen fragments={fragments} onFinish={handleFinish} />;
    case 'results':
      return (
        <ResultsScreen
          nom={studentInfo.nom}
          cognom={studentInfo.cognom}
          grup={studentInfo.grup}
          results={results}
          onRestart={handleRestart}
          sheetsUrl={SHEETS_URL || undefined}
        />
      );
  }
}
