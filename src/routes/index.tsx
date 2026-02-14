import { createFileRoute } from '@tanstack/react-router'

import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <Container sx={{ minHeight: '100dvh', p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="h1">Hello!</Typography>
        <Button variant="contained">Hello World</Button>
        <Button>Hello World</Button>
      </Stack>
    </Container>
  )
}
