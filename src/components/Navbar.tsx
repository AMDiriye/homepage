import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import odolaLogo from "figma:asset/c8ea89c21d5dcde07dec0d9e599c6a64c8cc0219.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Features", href: "/#features", isExternal: false },
    { label: "About", href: "/about", isExternal: false },
    { label: "Support", href: "/support", isExternal: false },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200" 
          : "bg-white/80 backdrop-blur-xl"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="group flex items-center gap-2">
              <img src={odolaLogo} alt="Odola" className="h-8" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-gray-600 hover:text-[#101418] transition-colors duration-200 relative group py-2 px-1 min-h-[44px] flex items-center"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#27D163] group-hover:w-full transition-all duration-200" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              className="bg-[#27D163] hover:bg-[#27D163]/90 text-white px-6 py-2.5 rounded-full transition-all duration-200 shadow-md min-h-[44px]"
            >
              Download Odola
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 hover:bg-gray-100 rounded-xl transition-colors duration-200 active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-gray-900" />
            ) : (
              <Menu className="h-6 w-6 text-gray-900" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block text-gray-600 hover:text-[#101418] transition-colors duration-200 py-3 min-h-[44px] flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4">
                <Button className="w-full bg-[#27D163] hover:bg-[#27D163]/90 text-white rounded-full shadow-md min-h-[44px] py-3">
                  Download Odola
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
