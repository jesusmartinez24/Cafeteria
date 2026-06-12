import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Importamos el CSS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

import {
  BrowserRouter
} from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <App />
  </BrowserRouter>

)
