'use client';

import { ReactNode } from 'react';

export default function Footer(): ReactNode {
  return (
    <footer className="bg-black text-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
        
        {/* Logo / About */}
        <div>
          <h2 className="text-xl font-bold mb-2">My App</h2>
          <p className="text-gray-400 text-sm">
            Learn web development with modern technologies like React & Next.js.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-400">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/courses" className="hover:text-white">Our Courses</a></li>
            <li><a href="/contact" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-gray-400 text-sm">Email: info@myapp.com</p>
          <p className="text-gray-400 text-sm">Phone: +91 12345 67890</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm py-4 border-t border-gray-700">
        © 2026 My App. All rights reserved.
      </div>
    </footer>
  );
}