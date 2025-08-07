import React, { lazy,Suspense } from 'react'
import { useRoutes } from 'react-router-dom'

const Layout = lazy(() => import('./pages/layout/Layout'))
const Home = lazy(() => import('./pages/home'))
const About = lazy(() => import('./pages/about'))

const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'))
const Login = lazy(() => import('./pages/login/Login'))
const Auth = lazy(() => import('./pages/auth/Auth'))

const Statistic = lazy(() => import('./pages/dashboard/statistic/Statistic'))
const User = lazy(() => import('./pages/dashboard/user/User'))
const Contact = lazy(() => import('./pages/dashboard/contact'))
const Movie = lazy(() => import('./pages/dashboard/movie/Movie'))
const Help = lazy(() => import('./pages/dashboard/help/Help'))


const App = () => {
  return (
    <>
    <Suspense fallback = {<div className='flex items-center justify-center mt-[170px]'>Loading...</div>}>
      {
        useRoutes([
          {
            path:'/',
            element: <Layout/>,
            children:[
              {
                index: true,
                element: <Home />,
              },
              {
                path:'/about',
                element: <About />,
              },
            ]
          },
          {
            path:'/',
            element:<Auth/>,
            children:[
              {
                path:"/dashboard",
                element:<Dashboard/>,
                children:[
                  {
                    index:true,
                    element: <Statistic/>
                  },
                  {
                     path:'user',
                    element: <User/>,
                    children:[
                       {
                        index: true,
                        element : <div><p>Active user</p></div>
                       },
                       {
                        path:'archive',
                        element : <div><p>Archive user</p></div>
                       },
                       {
                        path:'deleted',
                        element : <div><p>Deleted user</p></div>
                       },
                    ]
                  },
                  {
                     path:'contact',
                    element: <Contact/>
                  },
                  {
                     path:'movie',
                    element: <Movie/>
                  },
                  {
                     path:'help',
                    element: <Help/>
                  }
                ]
              }
            ]
          },
          {
            path:'/login',
            element:<Login/>,
          },
        
        ])
      }
    </Suspense>
    </>
  )
}

export default App