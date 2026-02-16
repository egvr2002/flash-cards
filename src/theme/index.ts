import { createTheme, responsiveFontSizes } from '@mui/material/styles'
import { palette } from './palette'
import { typography } from './typography'
import { components } from './components'

let theme = createTheme({
  colorSchemes: palette,
  typography: typography,
  components: components,
})

theme = responsiveFontSizes(theme)

export { theme }
