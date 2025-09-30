import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from "./components/ui/provider.tsx"
import { Box, Container } from '@chakra-ui/react'
import App from './App.tsx'
import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <Box as="main" pb={8}>
        <Container maxW="container.md" pt={4}>
          <App />
        </Container>
      </Box>
    </Provider>
  </StrictMode>,
)
