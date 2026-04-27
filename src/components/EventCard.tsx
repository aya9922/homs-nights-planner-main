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
      className={`group relative overflow-hidden rounded-2xl ${
        featured ? "neon-border animate-glow-pulse" : "glass-card"
      }`}
    >
      {/* Featured Badge */}
      {featured && (
        <div className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} z-10 flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full text-xs font-bold text-primary-foreground shadow-neon ${isRTL ? "flex-row-reverse" : ""}`}>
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Price Badge */}
        <div className={`absolute bottom-4 ${isRTL ? "right-4" : "left-4"} bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-xl`}>
          <span className="text-primary-foreground font-bold text-lg">${price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <h3 className="text-xl font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Info Row */}
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary" />
            {date}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary" />
            {location}
          </div>
        </div>

        {/* Seats Progress */}
        <div className="space-y-2">
          <div className={`flex items-center justify-between text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-1.5 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Users className="w-4 h-4 text-primary" />
              <span className={isLowSeats ? "text-primary font-semibold" : "text-muted-foreground"}>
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
                isLowSeats ? "bg-primary shadow-neon" : "bg-primary/70"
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
            className={`w-full mt-2 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary font-semibold hover:bg-primary hover:text-primary-foreground hover:shadow-neon transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {t("event.viewDetails")}
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

export default EventCard;
