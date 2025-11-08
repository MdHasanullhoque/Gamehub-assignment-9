import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// slider css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// import { RouterProvider } from 'react-router'
import { RouterProvider } from "react-router";
import router from './Routes/router.jsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthProvider from './Context/AuthProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer />
    </AuthProvider>

  </StrictMode>,
)
