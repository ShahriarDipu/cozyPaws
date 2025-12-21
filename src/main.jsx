import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Navbar from './Navbar/Navbar.jsx';
import Services from './Pages/Services.jsx';
import { Home } from './Home/Home.jsx';
import ServiceDetails from './Components/ServiceDetails/ServiceDetails.jsx';
import MyProfile from './MyProfile/MyProfile.jsx';
import { LoginRegister } from './Pages/Login/LoginRegister.jsx';
import { AuthProvider } from './Context/AuthProvider.jsx';
import { Toaster } from 'react-hot-toast';
import { PrivateRoute } from './PrivateRoute/PrivateRoute.jsx';
import Error from './Pages/Error.jsx';
import ForgotPassword from './Components/ForgotPassword/ForgotPassword.jsx';
import "animate.css";

const router = createBrowserRouter([
  {
    path: "/",
   Component:Home,
  },
  {
    path:"services",
    Component:Services
  },
  {
    path:"serviceDetails",
    Component:ServiceDetails
  },
 {
  path: "/profile",
  element: (
    <PrivateRoute>
     <MyProfile></MyProfile>
    </PrivateRoute>
  ),
  
}

,
 {
  path: "/serviceDetails/:id",
  element: (
    <PrivateRoute>
      <ServiceDetails></ServiceDetails>
    </PrivateRoute>
  ),
}
,
  {
    path:"/loginRegister",
    Component:LoginRegister
  },
  {
  path: "/forgotpassword",
  Component: ForgotPassword
}
,
   {
        path:"*",
        Component:Error
    },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <RouterProvider router={router} />
        <Toaster position="top-right" reverseOrder={false} />
     </AuthProvider>
  </StrictMode>
)
