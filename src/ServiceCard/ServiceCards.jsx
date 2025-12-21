import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function ServiceCards() {
      const [services, setServices] = useState([]);
        useEffect(() => {
          fetch("/data.json")
            .then((res) => res.json())
            .then((data) => setServices(data))
            .catch((error) => console.error("Error loading data.json", error));
        }, []);
    console.log(services)
      if (!services.length) {
    return (
      <p className="text-center text-slate-500">
        No services available.
      </p>
    );
  }
  return (
    <div className="w-16/17 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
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

            <p className="text-slate-600 text-sm line-clamp-3">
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
  );
}
