import { Link } from "react-router";

export default function ServiceCards({ services = [] }) {
 

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <div
          key={service.serviceId}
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
        </div>
      ))}
    </div>
  );
}
