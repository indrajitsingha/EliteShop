import { Suspense } from 'react'
import './App.css'
import CustomerRoutes from './routes/CustomerRoutes'
import { RouterProvider } from 'react-router-dom'

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {/* <RouterProvider router={modRoutes} /> */}
      <RouterProvider router={CustomerRoutes} />
    </Suspense>
  )
}

export default App
