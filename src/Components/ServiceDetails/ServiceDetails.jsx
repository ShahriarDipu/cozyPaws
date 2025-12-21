import React, { use, useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams, useSearchParams } from "react-router";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Star,
  Clock,
  Mail,
  User,
  ArrowLeft,
  Check,
  Calendar,
  Shield,
  Award,
  Heart,
} from "lucide-react";
import { AuthContext } from "../../Context/AuthContext";

export default function ServiceDetails() {
    
    const {user,loading}=use(AuthContext)
    const location = useLocation();
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-slate-500">Checking authentication...</p>
    </div>
  );
}

if (!user) {
  return (
    <Navigate
      to="/loginRegister"
      state={{ from: location.pathname }}
      replace
    />
  );
}

    const {id}=useParams()
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("id");

  const [service, setService] = useState(null);
useEffect(() => {
  fetch("/data.json")
    .then((res) => res.json())
    .then((data) => {
      const foundService = data.find(
        (item) => String(item.serviceId) === String(id)
      );
      setService(foundService);
    })
    .catch((err) => console.error("Failed to load service", err));
}, [id]);


  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Loading service details...</p>
      </div>
    );
  }
  const handleBooking = () => {
  if (!user) {
    toast.error("Please login to book a service");
    return;
  }

  toast.success("🎉 Booking successful!", {
    position: "top-right",
    autoClose: 3000,
    theme: "light",
  });
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* BACK */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-sky-600 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Services
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* IMAGE */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={service.image}
                alt={service.serviceName}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 left-4 bg-sky-500 text-white px-4 py-2 rounded-full">
                {service.category}
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-white px-3 py-2 rounded-full">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="font-bold">{service.rating}</span>
              </div>
            </div>

            {/* INFO */}
            <div className="bg-white rounded-2xl shadow p-6">
              <div className="flex justify-between flex-wrap gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    {service.serviceName}
                  </h1>
                  <p className="text-slate-600">{service.providerName}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-sky-600">
                    ${service.price}
                  </p>
                  <p className="text-slate-500">per session</p>
                </div>
              </div>

              <div className="flex gap-6 mb-6 text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-sky-500" />
                  {service.slotsAvailable} slots available
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-sky-500" />
                  {service.providerEmail}
                </div>
              </div>

              <div className="border-t pt-6">
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* FEATURES */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
                <Feature icon={Check} text="Certified Experts" />
                <Feature icon={Shield} text="Fully Insured" />
                <Feature icon={Award} text="Top Rated" />
                <Feature icon={Heart} text="Pet Friendly" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT – BOOKING FORM (UNCHANGED) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="sticky top-24 h-fit"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Book This Service
              </div>

              <div className="p-6">
                <form className="space-y-4">
                  <div>
                    <label className="block text-slate-700 mb-1">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={user.displayName}
                        placeholder="Enter your name"
                        className="w-full border rounded-lg pl-10 py-2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                          value={user.email}
                        type="email"
                        placeholder="Enter your email"
                        className="w-full border rounded-lg pl-10 py-2"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 text-sm">
                    <div className="flex justify-between mb-2">
                      <span>Service Price</span>
                      <span>${service.price}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t pt-2">
                      <span>Total</span>
                      <span className="text-sky-600">${service.price}</span>
                    </div>
                  </div>
<button
  type="button"
  onClick={handleBooking}
  className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-sky-600 hover:to-blue-700 transition"
>
  Book Now
</button>


                  <p className="text-xs text-center text-slate-500">
                    By booking, you agree to our terms and conditions
                  </p>
                </form>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

/* Helper */
function Feature({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-2 text-slate-600">
      <Icon className="w-5 h-5 text-green-500" />
      {text}
    </div>
  );
}
