import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, MapPin } from 'lucide-react';

const experts = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Winter Pet Care Specialist",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    rating: 4.9,
    location: "New York"
  },
  {
    name: "Dr. James Wilson",
    specialty: "Pet Dermatology Expert",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    rating: 4.8,
    location: "Chicago"
  },
  {
    name: "Dr. Emily Chen",
    specialty: "Small Animal Medicine",
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    rating: 4.9,
    location: "Los Angeles"
  },
  {
    name: "Dr. Michael Brown",
    specialty: "Pet Nutrition Specialist",
    experience: "15 years",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    rating: 4.7,
    location: "Boston"
  }
];

export default function ExpertVets() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Certified Professionals
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Meet Our Expert Vets
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our team of experienced veterinarians specializes in winter pet care to ensure your companions stay healthy and happy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experts.map((expert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium">{expert.rating}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{expert.name}</h3>
                  <p className="text-sky-300 text-sm mb-2">{expert.specialty}</p>
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>{expert.experience}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {expert.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}