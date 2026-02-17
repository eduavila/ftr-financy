import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  userName?: string;
}

export default function Navbar({ userName = "CT" }: NavbarProps) {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", path: "/" },
    { label: "Transações", path: "/transactions" },
    { label: "Categorias", path: "/categories" },
  ];

  return (
    <nav className="w-full px-4 sm:px-8 lg:px-12 py-4 bg-white border-b border-gray-200">
      <div className="w-full max-w-[1280px] mx-auto flex justify-between items-center relative">
        {/* Logo */}
        <button onClick={() => setLocation("/")} className="flex items-center gap-2 flex-shrink-0">
          <img src="/logo.svg" alt="Logo Financy" className="w-32 h-8" />
        </button>

        {/* Navigation - Desktop */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-5">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              className={`text-sm font-['Inter'] transition-colors ${location === item.path
                ? "text-[#1e6e42] font-medium"
                : "text-gray-600 font-normal hover:text-gray-900"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-600" />
          ) : (
            <Menu className="w-6 h-6 text-gray-600" />
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => setLocation("/profile")}
          className="w-9 h-9 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden hover:bg-gray-400 transition-colors flex-shrink-0"
        >
          <span className="text-gray-900 text-sm font-medium font-['Inter']">{userName}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setLocation(item.path);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-4 py-2 rounded-lg transition-colors ${location === item.path
                ? "bg-[#e0fae9] text-[#1e6e42] font-medium"
                : "text-gray-600 font-normal hover:bg-gray-50"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
