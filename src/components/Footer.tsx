import { Camera, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const categories = [
    'DSLR Cameras',
    'Mirrorless Cameras',
    'EF Lenses',
    'RF Lenses',
    'Drones',
    'Lighting & Flashes'
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Camera className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold text-white">Flex Lens</span>
            </div>
            <p className="text-gray-400 text-sm mb-4 italic">
              "Capture. Create. Inspire."
            </p>
            <p className="text-gray-400 text-sm mb-6">
              Premium photo and video equipment for creators who demand excellence. From cameras to complete production kits.
            </p>

            <div className="space-y-3 mb-6">
              <a
                href="mailto:flexlensmedia@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>flexlensmedia@gmail.com</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-5 h-5" />
                <span>24/7 Customer Support</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Worldwide Shipping Available</span>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white p-2 rounded-lg transition-all">
                  <Instagram className="w-5 h-5" />
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white p-2 rounded-lg transition-all">
                  <Youtube className="w-5 h-5" />
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white p-2 rounded-lg transition-all">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white p-2 rounded-lg transition-all">
                  <Facebook className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Shop Categories</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <button className="hover:text-white transition-colors">{category}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-gray-400 text-sm mb-6">
              <li><button className="hover:text-white transition-colors">About Us</button></li>
              <li><button className="hover:text-white transition-colors">Contact Support</button></li>
              <li><button className="hover:text-white transition-colors">Shipping Info</button></li>
              <li><button className="hover:text-white transition-colors">Returns & Exchanges</button></li>
              <li><button className="hover:text-white transition-colors">Warranty</button></li>
              <li><button className="hover:text-white transition-colors">FAQ</button></li>
            </ul>

            <h3 className="text-white font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-3">
              Get exclusive deals and updates
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all text-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2025 Flex Lens. All rights reserved. Gear up for your next shot.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
