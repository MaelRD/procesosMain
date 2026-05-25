import React from 'react';
import { Landing as BaseLanding } from './landing.jsx';
import { useStore } from '@nanostores/react';
import { tweakStore } from '../store.js';

export function LandingIsland() {
  const t = useStore(tweakStore);
  
  const toggleTheme = () => tweakStore.setKey('theme', t.theme === 'dark' ? 'light' : 'dark');
  
  return (
    <BaseLanding
      variant={t.variant || 'bold'}
      theme={t.theme || 'light'}
      onToggleTheme={toggleTheme}
      onEnterApp={() => window.location.href='/app'}
      onPickModule={(id) => window.location.href='/app?module=' + id}
    />
  );
}
