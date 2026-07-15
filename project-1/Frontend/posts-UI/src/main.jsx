import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import { Posts } from './pages/Posts.jsx'
import { Create } from './pages/Create.jsx'
import { Home } from './pages/Home.jsx'
import { DashLayout } from './layouts/DashLayout.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App></App>,
    children: [
      {
        path: '/',
        element: <MainLayout></MainLayout>,
        children: [
          {
            path: '/home',
            element: <Home></Home>,
          },
          {
            path: '/posts',
            element: <Posts></Posts>,
          },
        ]

      },
      {
        path: "/",
        element: <DashLayout></DashLayout>,
        children: [
          {
            path: 'create',
            element: <Create></Create>,
          }
        ]

      }
    ]
  },
  {}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
