import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Calendar, MapPin, Users, ArrowLeft, Minus, Plus, 
  CreditCard, Smartphone, Check, Wine, Star, Music, Sparkles 
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockEvents } from "@/data/events";
import { useLanguage } from "@/contexts/LanguageContext";

type BookingStep = "details" | "payment" | "success";

const EventDetails = () => {
  const { t, isRTL } = useLanguage();
  const { id } = useParams();
  const event = mockEvents.find((e) => e.id === id);
  const [seats, setSeats] = useState(1);
  const [step, setStep] = useState<BookingStep>("details");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wallet">("card");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t("details.notFound")}</h1>
          <Link to="/events">
            <Button variant="neon">{t("details.backToEvents")}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = event.price * seats;
  const ticketId = `HOMS-${event.id}-${Date.now().toString(36).toUpperCase()}`;

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep("success");
    }, 2000);
  };

  const serviceIcons: Record<string, React.ElementType> = {
    "VIP Lounge": Star,
    "Free Drinks": Wine,
    "Live DJ": Music,
    "Fireworks": Sparkles,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link
              to="/events"
              className={`inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <ArrowLeft className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
              {t("details.backToEvents")}
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Event Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="relative rounded-2xl overflow-hidden mb-8 neon-border">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-80 object-cover"
                />
                {event.featured && (
                  <div className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} flex items-center gap-1.5 bg-primary px-4 py-2 rounded-full text-sm font-bold text-primary-foreground shadow-neon ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Sparkles className="w-4 h-4" />
                    {t("event.featured")}
                  </div>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>
              
              <div className={`flex flex-wrap gap-4 mb-6 text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Calendar className="w-5 h-5 text-primary" />
                  {event.date}
                </div>
                <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <MapPin className="w-5 h-5 text-primary" />
                  {event.location}
                </div>
                <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Users className="w-5 h-5 text-primary" />
                  {event.availableSeats} {t("details.seatsLeft")}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {event.description}
              </p>

              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">{t("details.includedServices")}</h3>
                <div className="grid grid-cols-2 gap-4">
                  {event.services.map((service) => {
                    const Icon = serviceIcons[service] || Check;
                    return (
                      <div
                        key={service}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-sm font-medium">{service}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Booking Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card p-8 sticky top-28">
                {step === "details" && (
                  <div className="space-y-6">
                    <div className={`flex items-center justify-between pb-6 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-muted-foreground">{t("details.pricePerSeat")}</span>
                      <span className="text-2xl font-bold text-primary">
                        ${event.price}
                      </span>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3">
                        {t("details.numberOfSeats")}
                      </label>
                      <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <button
                          onClick={() => setSeats(Math.max(1, seats - 1))}
                          className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="text-3xl font-bold w-16 text-center">
                          {seats}
                        </span>
                        <button
                          onClick={() =>
                            setSeats(Math.min(event.availableSeats, seats + 1))
                          }
                          className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {t("details.maxSeats").replace("{count}", event.availableSeats.toString())}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                      <div className={`flex items-center justify-between mb-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-lg font-medium">{t("details.total")}</span>
                        <span className="text-3xl font-bold text-primary neon-text">
                          ${totalPrice}
                        </span>
                      </div>
                      <Button
                        variant="hero"
                        size="xl"
                        className="w-full"
                        onClick={() => setStep("payment")}
                      >
                        {t("details.proceedToPayment")}
                      </Button>
                    </div>
                  </div>
                )}

                {step === "payment" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold">{t("details.paymentDetails")}</h3>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPaymentMethod("card")}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "card"
                            ? "border-primary bg-primary/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <CreditCard className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">{t("details.creditCard")}</span>
                      </button>
                      <button
                        onClick={() => setPaymentMethod("wallet")}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "wallet"
                            ? "border-primary bg-primary/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <Smartphone className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">{t("details.digitalWallet")}</span>
                      </button>
                    </div>

                    {paymentMethod === "card" && (
                      <div className="space-y-4">
                        <Input placeholder={t("details.cardNumber")} className={isRTL ? "text-right" : ""} />
                        <div className="grid grid-cols-2 gap-4">
                          <Input placeholder={t("details.mmYY")} className={isRTL ? "text-right" : ""} />
                          <Input placeholder={t("details.cvv")} className={isRTL ? "text-right" : ""} />
                        </div>
                        <Input placeholder={t("details.cardholderName")} className={isRTL ? "text-right" : ""} />
                      </div>
                    )}

                    {paymentMethod === "wallet" && (
                      <div className="text-center py-8">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                          <Smartphone className="w-10 h-10 text-primary" />
                        </div>
                        <p className="text-muted-foreground">
                          {t("details.scanWallet")}
                        </p>
                      </div>
                    )}

                    <div className="pt-6 border-t border-white/10">
                      <div className={`flex items-center justify-between mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">
                          {seats} {seats > 1 ? (isRTL ? "مقاعد" : "seats") : (isRTL ? "مقعد" : "seat")} × ${event.price}
                        </span>
                        <span className="text-xl font-bold">${totalPrice}</span>
                      </div>
                      <Button
                        variant="hero"
                        size="xl"
                        className={`w-full ${isRTL ? "flex-row-reverse" : ""}`}
                        onClick={handlePayment}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <span className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                            />
                            {t("details.processing")}
                          </span>
                        ) : (
                          t("details.payAmount").replace("${amount}", totalPrice.toString())
                        )}
                      </Button>
                      <button
                        onClick={() => setStep("details")}
                        className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {t("details.goBack")}
                      </button>
                    </div>
                  </div>
                )}

                {step === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
                    >
                      <Check className="w-10 h-10 text-green-500" />
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-2">{t("details.bookingConfirmed")}</h3>
                    <p className="text-muted-foreground mb-8">
                      {t("details.ticketSent")}
                    </p>

                    <div className="glass p-6 rounded-2xl mb-6">
                      <div className="bg-white p-4 rounded-xl inline-block mb-4">
                        <QRCodeSVG
                          value={ticketId}
                          size={160}
                          level="H"
                          includeMargin
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {t("details.ticketID")}
                      </p>
                      <p className="font-mono font-bold text-primary">
                        {ticketId}
                      </p>
                    </div>

                    <div className={`${isRTL ? "text-right" : "text-left"} glass p-4 rounded-xl mb-6`}>
                      <div className={`flex justify-between py-2 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("details.event")}</span>
                        <span className="font-medium">{event.title}</span>
                      </div>
                      <div className={`flex justify-between py-2 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("details.date")}</span>
                        <span className="font-medium">{event.date}</span>
                      </div>
                      <div className={`flex justify-between py-2 border-b border-white/10 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("details.seats")}</span>
                        <span className="font-medium">{seats}</span>
                      </div>
                      <div className={`flex justify-between py-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-muted-foreground">{t("details.totalPaid")}</span>
                        <span className="font-bold text-primary">${totalPrice}</span>
                      </div>
                    </div>

                    <Link to="/events">
                      <Button variant="neon" size="lg" className="w-full">
                        {t("details.exploreMore")}
                      </Button>
                    </Link>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EventDetails;