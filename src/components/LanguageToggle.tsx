import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage, isRTL } = useLanguage();

  // Calculate x position based on language and RTL mode
  // In RTL with flex-row-reverse, visual order is AR (left) then EN (right)
  // But x position is still relative to DOM order (EN then AR)
  // So we need to invert the logic for RTL
  const getXPosition = () => {
    if (isRTL) {
      // In RTL: AR is visually first but DOM-second, so AR selected = x: 40
      // EN is visually second but DOM-first, so EN selected = x: 0
      return language === "ar" ? 40 : 0;
    } else {
      // In LTR: EN is first (x: 0), AR is second (x: 40)
      return language === "en" ? 0 : 40;
    }
  };

  return (
    <div className={`relative flex items-center glass rounded-full p-1 ${isRTL ? "flex-row-reverse" : ""}`}>
      <motion.div
        className="absolute h-7 w-10 bg-primary rounded-full"
        initial={false}
        animate={{
          x: getXPosition(),
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      <button
        onClick={() => setLanguage("en")}
        className={`relative z-10 w-10 h-7 text-xs font-bold rounded-full transition-colors ${
          language === "en" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("ar")}
        className={`relative z-10 w-10 h-7 text-xs font-bold rounded-full transition-colors ${
          language === "ar" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        AR
      </button>
    </div>
  );
};

export default LanguageToggle;
