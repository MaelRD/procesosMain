import React, { useState, useEffect } from 'react';
import { Sidebar, TopBar } from './appshell.jsx';
import { DocPage } from './docpage.jsx';
import { useStore } from '@nanostores/react';
import { tweakStore } from '../store.js';

/**
 * Componente integrador que representa la aplicación principal (App Island).
 *
 * @remarks
 * Este componente es montado como una "isla" interactiva en Astro. Enlaza el estado
 * global de persistencia con los componentes de la interfaz (Sidebar, TopBar, DocPage).
 * Resuelve y administra el módulo activo y la secuencia de migas de pan dinámicamente.
 */
export function AppIsland() {
  const t = useStore(tweakStore);
  const [current, setCurrent] = useState('contabilidad/Cierre mensual');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mod = params.get('module');
    if (mod) setCurrent(mod);
  }, []);

  const toggleTheme = () => tweakStore.setKey('theme', t.theme === 'dark' ? 'light' : 'dark');

  // Derivar las migas de pan (breadcrumbs) de la selección actual
  const crumbs = ['Procesos', ...current.split('/').map(s => s.charAt(0).toUpperCase() + s.slice(1))];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar current={current} onPick={(id) => setCurrent(id)} />
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <TopBar
          onBack={() => window.location.href='/'}
          onToggleTheme={toggleTheme}
          theme={t.theme || 'light'}
          crumbs={crumbs}
        />
        <DocPage variant={t.variant || 'bold'} />
      </main>
    </div>
  );
}
