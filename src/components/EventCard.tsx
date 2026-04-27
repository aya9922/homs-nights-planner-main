import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface EventCardProps {
  id: string;
  title: string;
  date: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  image: string;
  services: string[];
  location: string;
  featured?: boolean;
}

const EventCard = ({
  id,
  title,
  date,
  price,
  availableSeats,
  totalSeats,
  image,
  services,
  location,
  featured = false,
}: EventCardProps) => {
  const { t, isRTL } = useLanguage();
  const seatsPercentage = (availableSeats / totalSeats) * 100;
  const isLowSeats = seatsPercentage < 20;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group relative rounded-2xl p-[1px] ${
        featured ? "shadow-neon-intense animate-glow-pulse" : "shadow-neon"
      } bg-[linear-gradient(135deg,rgba(138,43,226,0.75)_0%,rgba(0,245,255,0.65)_100%)]`}
    >
      <div className={`relative overflow-hidden rounded-2xl ${featured ? "glass-card" : "glass-card"}`}>
      {/* Featured Badge */}
      {featured && (
        <div className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} z-10 flex items-center gap-1.5 bg-[linear-gradient(90deg,#8A2BE2_0%,#00F5FF_100%)] px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-neon-intense ${isRTL ? "flex-row-reverse" : ""}`}>
          <Sparkles className="w-3 h-3" />
          {t("event.featured")}
        </div>
      )}

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F021F]/90 via-[#0F021F]/30 to-transparent" />
        
        {/* Price Badge */}
        <div className={`absolute bottom-4 ${isRTL ? "right-4" : "left-4"} bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-neon`}>
          <span className="text-white font-bold text-lg">${price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <h3 className="text-xl font-black text-foreground line-clamp-1 group-hover:text-[#00F5FF] transition-colors">
          {title}
        </h3>

        {/* Info Row */}
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#00F5FF]" />
            {date}
          </div>
          <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#00F5FF]" />
            {location}
          </div>
        </div>

        {/* Seats Progress */}
        <div className="space-y-2">
          <div className={`flex items-center justify-between text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Users className="w-4 h-4 text-[#00F5FF]" />
              <span className={isLowSeats ? "text-[#00F5FF] font-semibold" : "text-muted-foreground"}>
                {availableSeats} {t("event.seats")}
              </span>
            </div>
            <span className="text-muted-foreground">{totalSeats} {t("event.total")}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${seatsPercentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className={`h-full rounded-full ${
                isLowSeats
                  ? "bg-[linear-gradient(90deg,#8A2BE2_0%,#00F5FF_100%)] shadow-neon-intense"
                  : "bg-[#00F5FF]/70"
              }`}
            />
          </div>
        </div>

        {/* Services */}
        <div className="flex flex-wrap gap-2">
          {services.slice(0, 3).map((service) => (
            <span
              key={service}
              className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
            >
              {service}
            </span>
          ))}
          {services.length > 3 && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
              +{services.length - 3} {t("event.more")}
            </span>
          )}
        </div>

        {/* CTA */}
        <Link to={`/events/${id}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full mt-2 py-3 rounded-full bg-white/5 border border-white/12 text-white font-semibold hover:bg-[linear-gradient(90deg,#8A2BE2_0%,#00F5FF_100%)] hover:border-white/0 hover:shadow-neon-intense transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {t("event.viewDetails")}
          </motion.button>
        </Link>
      </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
