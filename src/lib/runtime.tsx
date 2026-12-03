import { createContext, useContext, type ReactNode } from 'react';
import type { PerformanceProfile } from './portfolio';
import type { ThemeChoice } from '../config/portfolio.config';

export interface RuntimeValue {
  mode: ThemeChoice;
  resolvedMode: 'dark' | 'light';
  profile: PerformanceProfile;
  toggleTheme: () => void;
  introComplete: boolean;
}

const RuntimeContext = createContext<RuntimeValue | null>(null);

export function RuntimeProvider({ value, children }: { value: RuntimeValue; children: ReactNode }) {
  return <RuntimeContext.Provider value={value}>{children}</RuntimeContext.Provider>;
}

export function useRuntime(): RuntimeValue {
  const context = useContext(RuntimeContext);
  if (!context) throw new Error('useRuntime must be used inside RuntimeProvider');
  return context;
}
