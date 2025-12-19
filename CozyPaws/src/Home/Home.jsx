import React from 'react'

import { Link } from "react-router";
import {
  Menu,
  Snowflake,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import WinterTips from "../Components/WinterTips/WinterTips";
import ExpertVets from "../Components/ExpertVets/ExpertVets";
import Testimonials from "../Components/Testimonials/Testimonials";
import { Footer } from "../Footer/Footer";
import Navbar from '../Navbar/Navbar';

export const Home = () => {
  return (
    <div>
<Navbar></Navbar>

       <HeroSlider/>
<WinterTips></WinterTips>
<ExpertVets></ExpertVets>
<Testimonials></Testimonials>


      {/* FOOTER */}
 <Footer></Footer>

    </div>
  )
}
