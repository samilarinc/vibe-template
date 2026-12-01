import { Palette, ThemeName } from '@msarinc/ui';
import palettes from './palettes.json';

/**
 * The app's colors, handed to the @msarinc/ui ThemeProvider. The only place colors are defined;
 * app.config.js reads the same JSON for the Android icon background. Change `primary` for the
 * brand color. `white` is the text color on top of `primary`.
 */
export const APP_PALETTES = palettes as Record<ThemeName, Palette>;
