import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Building2 } from "lucide-react";

const partners = [
  { name: "Al-Hamra Palace", nameAr: "قصر الحمراء" },
  { name: "Homs Grand Hotel", nameAr: "فندق حمص الكبير" },
  { name: "Al-Safir Events", nameAr: "السفير للفعاليات" },
  { name: "Diamond Venue", nameAr: "صالة دايموند" },
  { name: "Royal Garden", nameAr: "الحديقة الملكية" },
  { name: "City Lights Co.", nameAr: "سيتي لايتس" },
];

const PartnersSection = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
            <Building2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              {t("partners.badge")}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("partners.title")}{" "}
            <span className="text-primary neon-text">{t("partners.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t("partners.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col items-center justify-center gap-3 hover:neon-border transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors">
                {language === "ar" ? partner.nameAr : partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
