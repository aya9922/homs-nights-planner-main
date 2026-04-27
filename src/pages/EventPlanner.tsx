import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  PartyPopper, Cake, GraduationCap, Heart,
  MapPin, Palette, UtensilsCrossed, Wine, Sparkles,
  Check, ArrowRight, ArrowLeft, Send
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type EventType = "birthday" | "wedding" | "graduation" | null;
type Step = 1 | 2 | 3 | 4;

interface Service {
  id: string;
  name: string;
  icon: React.ElementType;
  price: number;
  description: string;
}

const EventPlanner = () => {
  const { t, isRTL } = useLanguage();
  const [step, setStep] = useState<Step>(1);
  const [eventType, setEventType] = useState<EventType>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState(50);
  const [eventDate, setEventDate] = useState("");
  const [contactInfo, setContactInfo] = useState({ name: "", email: "", phone: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services: Service[] = [
    { id: "venue", name: t("planner.venue"), icon: MapPin, price: 500, description: t("planner.premiumSpace") },
    { id: "decoration", name: t("planner.decoration"), icon: Palette, price: 300, description: t("planner.customDecor") },
    { id: "catering", name: t("planner.catering"), icon: UtensilsCrossed, price: 400, description: t("planner.gourmetMeals") },
    { id: "drinks", name: t("planner.drinks"), icon: Wine, price: 200, description: t("planner.openBar") },
    { id: "fireworks", name: t("planner.fireworks"), icon: Sparkles, price: 600, description: t("planner.lightShow") },
  ];

  const eventTypes = [
    { id: "birthday", name: t("planner.birthdayParty"), icon: Cake, color: "from-[#8A2BE2] to-[#00F5FF]" },
    { id: "wedding", name: t("planner.wedding"), icon: Heart, color: "from-[#00F5FF] to-[#8A2BE2]" },
    { id: "graduation", name: t("planner.graduation"), icon: GraduationCap, color: "from-[#8A2BE2] via-[#7A2DFF] to-[#00F5FF]" },
  ];

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((s) => s !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    const serviceTotal = selectedServices.reduce((sum, serviceId) => {
      const service = services.find((s) => s.id === serviceId);
      return sum + (service?.price || 0);
    }, 0);
    const guestMultiplier = Math.ceil(guestCount / 25);
    return serviceTotal * guestMultiplier;
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return eventType !== null;
      case 2:
        return selectedServices.length > 0 && eventDate !== "";
      case 3:
        return contactInfo.name && contactInfo.email && contactInfo.phone;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
              <PartyPopper className="w-4 h-4 text-[#00F5FF]" />
              <span className="text-sm font-medium text-muted-foreground">
                {t("planner.privateEvents")}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t("planner.planDream")} <span className="gradient-text neon-text">{t("planner.dreamEvent")}</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("planner.createMemories")}
            </p>
          </motion.div>

          {/* Progress Steps */}
          {!isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-center gap-2 mb-12"
            >
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s
                        ? "bg-primary text-primary-foreground shadow-neon"
                        : "bg-white/10 text-muted-foreground"
                    }`}
                  >
                    {step > s ? <Check className="w-5 h-5" /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`w-12 h-1 mx-2 rounded-full transition-all ${
                        step > s ? "bg-primary" : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {/* Form Steps */}
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card p-8"
              >
                {/* Step 1: Event Type */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-center mb-8">
                      {t("planner.whatType")}
                    </h2>
                    <div className="grid md:grid-cols-3 gap-4">
                      {eventTypes.map((type) => (
                        <motion.button
                          key={type.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setEventType(type.id as EventType)}
                          className={`p-6 rounded-2xl border-2 transition-all ${
                            eventType === type.id
                              ? "border-primary bg-primary/10 shadow-neon"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        >
                          <div
                            className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center`}
                          >
                            <type.icon className="w-8 h-8 text-white" />
                          </div>
                          <span className="font-semibold">{type.name}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Services & Details */}
                {step === 2 && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-center">
                      {t("planner.selectServices")}
                    </h2>
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {services.map((service) => (
                        <motion.button
                          key={service.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => toggleService(service.id)}
                          className={`p-5 rounded-xl border-2 text-left transition-all ${
                            selectedServices.includes(service.id)
                              ? "border-primary bg-primary/10 shadow-neon"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                              <service.icon className="w-6 h-6 text-primary" />
                            </div>
                            {selectedServices.includes(service.id) && (
                              <Check className="w-5 h-5 text-primary" />
                            )}
                          </div>
                          <h3 className="font-semibold mb-1">{service.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {service.description}
                          </p>
                          <span className="text-primary font-bold">${service.price}</span>
                        </motion.button>
                      ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t("planner.numberOfGuests")}
                        </label>
                        <Input
                          type="number"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          min={10}
                          max={500}
                          className={isRTL ? "text-right" : ""}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t("planner.eventDate")}
                        </label>
                        <Input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className={isRTL ? "text-right" : ""}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Info */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-center mb-8">
                      {t("planner.contactInfo")}
                    </h2>
                    <div className="max-w-md mx-auto space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t("planner.fullName")}
                        </label>
                        <Input
                          placeholder={t("planner.fullName")}
                          value={contactInfo.name}
                          onChange={(e) =>
                            setContactInfo({ ...contactInfo, name: e.target.value })
                          }
                          className={isRTL ? "text-right" : ""}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t("planner.emailAddress")}
                        </label>
                        <Input
                          type="email"
                          placeholder={t("planner.emailAddress")}
                          value={contactInfo.email}
                          onChange={(e) =>
                            setContactInfo({ ...contactInfo, email: e.target.value })
                          }
                          className={isRTL ? "text-right" : ""}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          {t("planner.phoneNumber")}
                        </label>
                        <Input
                          type="tel"
                          placeholder={t("planner.phoneNumber")}
                          value={contactInfo.phone}
                          onChange={(e) =>
                            setContactInfo({ ...contactInfo, phone: e.target.value })
                          }
                          className={isRTL ? "text-right" : ""}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Summary */}
                {step === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-center mb-8">
                      {t("planner.reviewEvent")}
                    </h2>
                    
                    <div className="space-y-4">
                      <div className={`flex justify-between py-3 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("planner.eventType")}</span>
                        <span className="font-medium capitalize">{eventType}</span>
                      </div>
                      <div className={`flex justify-between py-3 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("details.date")}</span>
                        <span className="font-medium">{eventDate}</span>
                      </div>
                      <div className={`flex justify-between py-3 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("planner.guests")}</span>
                        <span className="font-medium">{guestCount} {t("planner.people")}</span>
                      </div>
                      <div className="py-3 border-b border-white/10">
                        <span className="text-muted-foreground block mb-3">
                          {t("planner.selectedServices")}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedServices.map((serviceId) => {
                            const service = services.find((s) => s.id === serviceId);
                            return (
                              <span
                                key={serviceId}
                                className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium"
                              >
                                {service?.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <div className={`flex justify-between py-3 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("planner.contact")}</span>
                        <span className={`font-medium ${isRTL ? "text-left" : "text-right"}`}>
                          {contactInfo.name}
                          <br />
                          <span className="text-sm text-muted-foreground">
                            {contactInfo.email}
                          </span>
                        </span>
                      </div>
                      <div className={`flex justify-between py-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-lg font-semibold">{t("planner.estimatedTotal")}</span>
                        <span className="text-3xl font-bold text-primary neon-text">
                          ${calculateTotal()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className={`flex justify-between mt-8 pt-6 border-t border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                  {step > 1 ? (
                    <Button
                      variant="ghost"
                      onClick={() => setStep((step - 1) as Step)}
                      className={isRTL ? "flex-row-reverse" : ""}
                    >
                      <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-2 rotate-180" : "mr-2"}`} />
                      {t("planner.back")}
                    </Button>
                  ) : (
                    <div />
                  )}
                  {step < 4 ? (
                    <Button
                      variant="hero"
                      onClick={() => setStep((step + 1) as Step)}
                      disabled={!canProceed()}
                      className={isRTL ? "flex-row-reverse" : ""}
                    >
                      {t("planner.continue")}
                      <ArrowRight className={`w-4 h-4 ${isRTL ? "mr-2" : "ml-2"}`} />
                    </Button>
                  ) : (
                    <Button variant="hero" onClick={handleSubmit} className={isRTL ? "flex-row-reverse" : ""}>
                      <Send className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                      {t("planner.submitRequest")}
                    </Button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-500/20 flex items-center justify-center"
                >
                  <Check className="w-12 h-12 text-green-500" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-4">{t("planner.requestSubmitted")}</h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                  {t("planner.thankYou")}
                </p>
                <Button
                  variant="neon"
                  size="lg"
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    setEventType(null);
                    setSelectedServices([]);
                    setGuestCount(50);
                    setEventDate("");
                    setContactInfo({ name: "", email: "", phone: "" });
                  }}
                >
                  {t("planner.planAnother")}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default EventPlanner;