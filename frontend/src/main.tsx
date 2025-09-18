import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PlayerProvider } from './context/PlayerProvider.tsx'
import { createTheme, ThemeProvider, type ThemeOptions } from '@mui/material/styles';
import { BrowserRouter } from "react-router-dom";


const themeOptions: ThemeOptions = {
  palette: {
    primary: {
      main: '#b71c1c',
    },
    background: {
      default: '#111111',
      paper: '#212121',
    },
    text: {
      primary: '#ffffff',
    }, 
  },
}

const theme = createTheme(themeOptions);

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
      <StrictMode>
          <ThemeProvider theme={theme}>
              <PlayerProvider>
                  <App />
              </PlayerProvider>
          </ThemeProvider>
      </StrictMode>
  </BrowserRouter>
)
