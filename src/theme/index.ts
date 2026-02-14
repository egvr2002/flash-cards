import { createTheme, responsiveFontSizes } from '@mui/material/styles'

let theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
      },
    },
  },

  typography: {
    fontFamily: 'Geist',
  },
})

theme = responsiveFontSizes(theme)

export { theme }
