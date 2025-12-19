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
    path:"profile",
    Component:MyProfile
  },
  {
    path:"serviceDetails/:id",
    Component:ServiceDetails
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>
)
