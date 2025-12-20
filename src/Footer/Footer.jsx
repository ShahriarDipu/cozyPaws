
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
export const Footer = () => {
  return (
    <div>

      <footer className="bg-slate-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl">
                  <Snowflake className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">CozyPaws</span>
              </div>
              <p className="text-slate-400 max-w-md">
                Keeping your furry friends warm and cozy during the winter months.
              </p>

              <div className="flex gap-4 mt-6">
                <Facebook className="w-5 h-5 hover:text-sky-400 cursor-pointer" />
                <Twitter className="w-5 h-5 hover:text-sky-400 cursor-pointer" />
                <Instagram className="w-5 h-5 hover:text-sky-400 cursor-pointer" />
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
              <div className="space-y-3 text-slate-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-sky-400" />
                  hello@cozypaws.com
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-sky-400" />
                  +1 (555) 123-4567
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-400" />
                  123 Winter Lane, Snow City
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <div className="space-y-2 text-slate-400">
                <Link to="/" className="block hover:text-sky-400">Home</Link>
                <Link to="/services" className="block hover:text-sky-400">Services</Link>
                <a href="#" className="block hover:text-sky-400">Privacy Policy</a>
                <a href="#" className="block hover:text-sky-400">Terms of Service</a>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500">
            © 2024 CozyPaws. All rights reserved.
          </div>
        </div>
      </footer>


    </div>
  )
}
