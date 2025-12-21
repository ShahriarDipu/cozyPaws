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
import ServiceCards from '../ServiceCard/ServiceCards';

export const Home = () => {
  return (
    <div>
<Navbar></Navbar>

       <HeroSlider/>
       <div className="text-center max-w-3xl mx-auto my-12">
  {/* Badge */}
  <span className="inline-flex items-center gap-2 px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-semibold mb-4">
    ✨ Winter Specials
  </span>

  {/* Title */}
  <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
    Popular Winter Care Services
  </h2>

  {/* Description */}
  <p className="text-slate-600 text-lg">
    Discover our most loved services designed to keep your pets comfortable
    and healthy during the cold months.
  </p>
</div>

       <ServiceCards></ServiceCards>
<WinterTips></WinterTips>
<ExpertVets></ExpertVets>
<Testimonials></Testimonials>


      {/* FOOTER */}
 <Footer></Footer>

    </div>
  )
}
