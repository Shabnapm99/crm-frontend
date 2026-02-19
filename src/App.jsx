import React from 'react'
import LoginPage from './pages/LoginPage';
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import SignUpPage from './pages/SignUpPage';
import Root from './routes/Root';
import Home from './pages/Home';
import CustomersPage from './pages/CustomersPage';

function App() {

  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <Root />,
        children: [
          {
            path: '/',
            element: <Home/>
          },
          {
            path:'/customers',
            element:<CustomersPage/>
          }

        ]
      },
      {
        path: '/login',
        element: <LoginPage />
      },
      {
        path: '/sign-up',
        element: <SignUpPage />
      },
    ]

  )

  return (
    <RouterProvider router={router} />
  )
}

export default App