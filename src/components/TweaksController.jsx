import React from 'react';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio } from './tweaks-panel.jsx';


const DEFAULTS = {
  theme: 'light',
  variant: 'bold',
  view: 'landing'
};

export function TweaksController() {
  const [t, setTweak] = useTweaks(DEFAULTS);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', t.theme);
  }, [t.theme]);

  return (
    <TweaksPanel>
      <TweakSection label="Vista (Navegación)" />
      <div style={{ padding: '0 14px', fontSize: 11, opacity: 0.6 }}>
        Use links in the page to navigate.
      </div>

      <TweakSection label="Variante visual" />
      <TweakRadio
        label="Estilo"
        value={t.variant}
        options={[
          { value: 'classic', label: 'Conservad.' },
          { value: 'bold',    label: 'Novedosa' },
        ]}
        onChange={(v) => setTweak('variant', v)}
      />
      <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.55)', marginTop: -4, lineHeight: 1.4 }}>
        {t.variant === 'bold'
          ? 'Layout orbital, serif italicizado, marquee de cambios, glows intensos.'
          : 'Grid uniforme, gradiente sutil, listas tradicionales, glows discretos.'}
      </div>

      <TweakSection label="Tema" />
      <TweakRadio
        label="Modo"
        value={t.theme}
        options={[
          { value: 'dark',  label: 'Oscuro' },
          { value: 'light', label: 'Claro' },
        ]}
        onChange={(v) => setTweak('theme', v)}
      />
    </TweaksPanel>
  );
}
