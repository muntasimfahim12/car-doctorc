import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo + Description */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-white">Car Doctor</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Edwin Diaz is a software and web technologies engineer, a life
              coach trainer who is also a serial .
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-teal-600 transition"
              >
                <Facebook className="h-4 w-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-teal-600 transition"
              >
                <Twitter className="h-4 w-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-teal-600 transition"
              >
                <Instagram className="h-4 w-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-teal-600 transition"
              >
                <Linkedin className="h-4 w-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-teal-600 transition"
              >
                <Github className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-teal-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-500">
                  Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-500">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-teal-500">
                  Why Car Doctor
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-500">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-teal-500">
                  Support Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-500">
                  Feedback
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-500">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Car Doctor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
