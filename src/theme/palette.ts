import type { ColorSystemOptions, ThemeOptions } from '@mui/material/styles'

const lightColors: ColorSystemOptions = {
  palette: {
    primary: {
      main: '#415F91',
    },
    secondary: {
      main: '#565E71',
    },
    error: {
      main: '#BA1A1A',
    },
    background: {
      default: '#F9F9FF',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#191C20',
      secondary: '#44474E',
    },
    divider: '#C4C6D0',
  },
}

const darkColors: ColorSystemOptions = {
  palette: {
    primary: {
      main: '#AAC7FF',
    },
    secondary: {
      main: '#BEC6DC',
    },
    error: {
      main: '#FFB4AB',
    },
    background: {
      default: '#111318',
      paper: '#191C20',
    },
    text: {
      primary: '#E2E2E9',
      secondary: '#C4C6D0',
    },
    divider: '#44474E',
  },
}

export const palette: ThemeOptions["colorSchemes"] = {
  light: lightColors,
  dark: darkColors,
}
