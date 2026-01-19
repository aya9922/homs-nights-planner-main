import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import EventCard from "@/components/EventCard";
import { mockEvents } from "@/data/events";
import { Calendar, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const Events = () => {
  const { t, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredEvents = mockEvents.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                يناير 2025
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t("events.discover")} <span className="text-primary neon-text">{t("events.discoverTitle")}</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("events.findPerfect")}
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`flex flex-col sm:flex-row gap-4 mb-12 max-w-2xl mx-auto ${isRTL ? "sm:flex-row-reverse" : ""}`}
          >
            <div className="relative flex-1">
              <Search className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`} />
              <Input
                placeholder={t("events.search")}
                className={isRTL ? "pr-12" : "pl-12"}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className={`flex items-center justify-center gap-2 px-6 h-12 rounded-xl glass hover:bg-white/10 transition-colors ${isRTL ? "flex-row-reverse" : ""}`}>
              <Filter className="w-5 h-5" />
              <span className="font-medium">{t("events.filters")}</span>
            </button>
          </motion.div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <EventCard {...event} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg">
                {t("events.noEvents")} "{searchQuery}"
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Events;