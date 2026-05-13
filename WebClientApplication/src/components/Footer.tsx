import { Link } from "react-router-dom";
import logo from "../assets/Koskaer_logo.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
          <Link to="/" className="flex items-center" aria-label="Koskaer home">
            <img src={logo} alt="Koskaer" className="h-40 w-auto" />
          </Link>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Explore</p>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Legal</p>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Koskaer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
