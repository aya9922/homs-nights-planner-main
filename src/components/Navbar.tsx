import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, Calendar, PartyPopper, User, Home } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t, isRTL } = useLanguage();

  const navItems = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/events", label: t("nav.events"), icon: PartyPopper },
    { href: "/planner", label: t("nav.planner"), icon: Calendar },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between h-20 ${isRTL ? "flex-row-reverse" : ""}`}>
          {/* Logo */}
          <Link to="/" className={`flex items-center gap-3 group ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-10 h-10 rounded-xl bg-[#00F5FF] flex items-center justify-center shadow-neon group-hover:shadow-neon-intense transition-all duration-300">
              <span className="text-[#0F021F] font-black text-lg">H</span>
            </div>
            <span className="text-xl font-bold text-foreground">
              {isRTL ? (
                <>
                  <span className="text-[#00F5FF] neon-text">إيفنتس</span> حمص
                </>
              ) : (
                <>
                  Homs <span className="text-[#00F5FF] neon-text">Events</span>
                </>
              )}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-8 ${isRTL ? "flex-row-reverse" : ""}`}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  isActive(item.href)
                    ? "text-[#00F5FF]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00F5FF] shadow-neon"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Auth Buttons & Language Toggle */}
          <div className={`hidden md:flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            <LanguageToggle />
            <Link to="/login">
              <Button variant="ghost" size="sm" className={isRTL ? "flex-row-reverse" : ""}>
                <User className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                {t("nav.login")}
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="hero" size="sm">
                {t("nav.signup")}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-[#00F5FF] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-6"
          >
            <div className="flex flex-col gap-4">
              {/* Mobile Language Toggle */}
              <div className={`px-4 flex ${isRTL ? "justify-end" : "justify-start"}`}>
                <LanguageToggle />
              </div>
              
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isRTL ? "flex-row-reverse" : ""} ${
                    isActive(item.href)
                      ? "bg-[#00F5FF]/10 text-[#00F5FF] shadow-neon"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
              <div className={`flex gap-3 px-4 pt-4 border-t border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Link to="/login" className="flex-1">
                  <Button variant="glass" className="w-full">
                    {t("nav.login")}
                  </Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button variant="hero" className="w-full">
                    {t("nav.signup")}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
