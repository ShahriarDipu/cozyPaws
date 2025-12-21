import React, { use, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles, Star } from "lucide-react";
import { Footer } from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router";
import { AuthContext } from "../Context/AuthContext";

export default function Services() {
  const [services, setServices] = useState([]);
  const {user}=use(AuthContext)

  // ✅ NEW STATES
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((error) => console.error("Error loading data.json", error));
  }, []);

  // ✅ FILTER LOGIC
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.serviceName
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      service.description
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      {/* HEADER */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700 py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Winter 2024 Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Winter Care Services
            </h1>

            <p className="text-xl text-sky-100 max-w-2xl mx-auto">
              Browse our complete range of winter pet care services.
            </p>
          </motion.div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* ✅ SEARCH INPUT */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-10 border border-slate-200 rounded-lg"
              />
            </div>

           
          </div>

       
          <div className="flex flex-wrap gap-2 mt-4">
              <SlidersHorizontal className="w-9 h-8 mr-2  text-slate-500" />
            {["All", "Clothing", "Grooming", "Health", "Training"].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm border transition ${
                    selectedCategory === category
                      ? "bg-sky-600 text-white"
                      : "hover:text-sky-600"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-slate-600 mb-6">
          {filteredServices.length} services found
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.serviceName}
                className="h-52 w-full object-cover"
              />

              <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold">
                  {service.serviceName}
                </h3>

                <div className="flex items-center text-sm text-yellow-500 gap-1">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  {service.rating}
                </div>

                <p className="text-slate-600 text-sm">
                  {service.description}
                </p>

                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sky-600">
                    ${service.price}
                  </span>

                  <Link to={`/serviceDetails/${service.serviceId}`}>
                    <button className="px-4 py-2 bg-sky-600 text-white rounded-lg">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ✅ NO RESULTS */}
        {filteredServices.length === 0 && (
          <p className="text-center text-slate-500 mt-12">
            No services match your search.
          </p>
        )}
      </div>

      <Footer />
    </div>
  );
}
