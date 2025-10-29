/**
 * Below are the colors that are the core of your app's primary color palette.
 * These are used throughout the app to maintain consistency.
 */

const tintColorLight = '#053B27';
const tintColorDark = '#CFE9D6';

export const Colors = {
  light: {
    text: '#0B0B0B',
    muted: '#4F5B57',
    background: '#E6F3EA',
    cardBackground: '#FAFAF8',
    cardMint: '#DFF2E1',
    tint: tintColorLight,
    tabIconDefault: '#C8E3D0',
    tabIconSelected: tintColorLight,
    primary: '#053B27',
    primaryDark: '#042A1C',
    green600: '#216C4A',
    mintLight: '#DFF2E1',
    mint: '#CFE9D6',
    border: '#E3ECE6',
    shadow: 'rgba(5, 59, 39, 0.15)',
    white: '#FFFFFF',
  },
  dark: {
    text: '#FAFAF8',
    muted: '#C8E3D0',
    background: '#042A1C',
    cardBackground: '#053B27',
    cardMint: '#216C4A',
    tint: tintColorDark,
    tabIconDefault: '#216C4A',
    tabIconSelected: tintColorDark,
    primary: '#CFE9D6',
    primaryDark: '#042A1C',
    green600: '#216C4A',
    mintLight: '#216C4A',
    mint: '#053B27',
    border: '#216C4A',
    shadow: 'rgba(207, 233, 214, 0.2)',
    white: '#FAFAF8',
  },
};

export default Colors;