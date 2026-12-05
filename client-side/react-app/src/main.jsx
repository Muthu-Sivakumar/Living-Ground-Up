import { createBrowserRouter, RouterProvider } from "react-router"
import routes from "./routes.jsx"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// BASE_URL comes from `base` in vite.config.js, so routes work under the repo subpath
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} /> 
  </StrictMode>,
)
