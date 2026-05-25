
import { persistentMap } from '@nanostores/persistent';

export const tweakStore = persistentMap('tweaks:', {
  theme: 'light',
  variant: 'bold'
});
