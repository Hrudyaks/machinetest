import { createBrowserRouter, RouterProvider } from "react-router-dom"
import ApplicationForm from "./pages/Application/Application"
import LoginForm from "./pages/login/login"
import "./App.css"

function App() {
  const route = createBrowserRouter([
    {path:"/application", element:<ApplicationForm/>},
    {path:"/", element:<LoginForm/>}
  ]);

  return (
    <div>
      <RouterProvider router={route}/>
    </div>
  )
}

export default App
