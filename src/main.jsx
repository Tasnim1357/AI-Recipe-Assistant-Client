import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import New from './assets/New.jsx'
import {
  RouterProvider,
} from "react-router-dom";
import { router } from './Routes/Routes.jsx'
import { Toaster } from 'sonner'


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Toaster
        position="top-right"
        richColors
        closeButton
        theme="system"
      />
    <RouterProvider router={router} />

  </StrictMode>,
)
