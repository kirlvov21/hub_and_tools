const palette = {
  primaryBg: '#070C18',
  secondaryBg: '#101A33',

  gradientScreenStart: '#16143F',
  gradientScreenMid: '#0C1634',
  gradientScreenEnd: '#070C18',

  gradientBalanceStart: '#5B2BD6',
  gradientBalanceMid: '#1F5BFF',
  gradientBalanceEnd: '#00B7C8',

  gradientButtonStart: '#2A62FF',
  gradientButtonEnd: '#3EE7FF',

  defaultStroke: 'rgba(126, 168, 255, 0.22)',
  focusStroke: '#3EE7FF',
  glow: '#3EE7FF',

  glassActionBorder: 'rgba(126, 168, 255, 0.28)',
  glassActionBg: 'rgba(255, 255, 255, 0.06)',
  glassSurface: 'rgba(255, 255, 255, 0.03)',
  glassSurfaceBorder: 'rgba(126, 168, 255, 0.2)',
  glassHighlight: 'rgba(255, 255, 255, 0.07)',
  glassSheen: 'rgba(94, 168, 255, 0.04)',

  primaryText: '#F4F7FF',
  secondaryText: '#8E9BB8',
  contrastPrimaryText: '#FFFFFF',
  accentText: '#5AD8FF',

  primaryBgButtonDisabled: '#1A2748',
  secondaryBgButton: '#172448',

  primaryIcon: '#5AD8FF',
  secondaryIcon: '#6E7C9A',

  transparent: 'transparent',

  success: '#34D399',
  successBg: 'rgba(52, 211, 153, 0.18)',

  error: '#FF6B8A',
  errorBg: 'rgba(255, 107, 138, 0.16)',
  errorStroke: 'rgba(255, 107, 138, 0.55)',

  chartStroke: '#FFFFFF',
  chartFill: '#FFFFFF',

  modalOverlay: 'rgba(0, 0, 0, 0.45)',
  bottomSheetHandle: 'rgba(126, 168, 255, 0.35)',

  inputBg: 'rgba(255, 255, 255, 0.04)',

  brandOneWinAccent: '#3B9EFF',
  brandOneWinBackground: '#0B1A33',
  brandMostbetAccent: '#FF8A00',
  brandMostbetBackground: '#1A1208',
  brandWinlineAccent: '#FF6B00',
  brandWinlineBackground: '#0A0E18',
} as const;

export const COLORS = {
  BG: {
    primary: palette.primaryBg,
    secondary: palette.secondaryBg,
  },
  strokes: {
    default: palette.defaultStroke,
    focus: palette.focusStroke,
  },
  text: {
    primary: palette.primaryText,
    secondary: palette.secondaryText,
    contrastPrimary: palette.contrastPrimaryText,
    accent: palette.accentText,
  },
  buttons: {
    primaryBgDisabled: palette.primaryBgButtonDisabled,
    secondaryBg: palette.secondaryBgButton,
  },
  icons: {
    primary: palette.primaryIcon,
    secondary: palette.secondaryIcon,
  },
  card: {
    actionBorder: palette.glassActionBorder,
    actionBg: palette.glassActionBg,
  },
  glass: {
    surface: palette.glassSurface,
    border: palette.glassSurfaceBorder,
    highlight: palette.glassHighlight,
    sheen: palette.glassSheen,
  },
  glow: palette.glow,
  gradients: {
    screen: {
      start: palette.gradientScreenStart,
      mid: palette.gradientScreenMid,
      end: palette.gradientScreenEnd,
    },
    balanceTracker: {
      start: palette.gradientBalanceStart,
      mid: palette.gradientBalanceMid,
      end: palette.gradientBalanceEnd,
    },
    primaryButton: {
      start: palette.gradientButtonStart,
      end: palette.gradientButtonEnd,
    },
  },
  common: {
    transparent: palette.transparent,
  },
  success: {
    success: palette.success,
    successBg: palette.successBg,
  },
  error: {
    error: palette.error,
    errorBg: palette.errorBg,
    stroke: palette.errorStroke,
  },
  input: {
    bg: palette.inputBg,
  },
  chart: {
    stroke: palette.chartStroke,
    fill: palette.chartFill,
  },
  modal: {
    overlay: palette.modalOverlay,
    handle: palette.bottomSheetHandle,
  },
  brands: {
    oneWin: {
      accent: palette.brandOneWinAccent,
      background: palette.brandOneWinBackground,
    },
    mostbet: {
      accent: palette.brandMostbetAccent,
      background: palette.brandMostbetBackground,
    },
    winline: {
      accent: palette.brandWinlineAccent,
      background: palette.brandWinlineBackground,
    },
  },
} as const;
