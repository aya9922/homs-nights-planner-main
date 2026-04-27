import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/contexts/LanguageContext";

const Login = () => {
  const { t, isRTL } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16 flex items-center justify-center">
        <div className="container max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8"
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary flex items-center justify-center shadow-neon">
                <span className="text-primary-foreground font-black text-2xl">H</span>
              </div>
              <h1 className="text-2xl font-bold mb-2">{t("login.welcomeBack")}</h1>
              <p className="text-muted-foreground">
                {t("login.signInAccess")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <Mail className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`} />
                <Input
                  type="email"
                  placeholder={t("login.email")}
                  className={isRTL ? "pr-12" : "pl-12"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              <div className="relative">
                <Lock className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`} />
                <Input
                  type="password"
                  placeholder={t("login.password")}
                  className={isRTL ? "pr-12" : "pl-12"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className={`flex items-center justify-between text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
                <label className={`flex items-center gap-2 cursor-pointer ${isRTL ? "flex-row-reverse" : ""}`}>
                  <input type="checkbox" className="rounded border-white/20 bg-white/5" />
                  <span className="text-muted-foreground">{t("login.rememberMe")}</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  {t("login.forgotPassword")}
                </a>
              </div>

              <Button variant="hero" size="lg" className={`w-full ${isRTL ? "flex-row-reverse" : ""}`}>
                {t("login.signIn")}
                <ArrowRight className={`w-4 h-4 ${isRTL ? "mr-2" : "ml-2"}`} />
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-muted-foreground">
                {t("login.noAccount")}{" "}
                <Link to="/signup" className="text-primary font-semibold hover:underline">
                  {t("login.signUp")}
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Login;