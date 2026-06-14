import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { Menu as MenuIcon, X, MapPin, Phone, Clock, Star, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

import ufcLogo from "@assets/images_1781282296113.jpg";
import heroAsset from "@assets/ufc-restaurant-solapur-solapur-restaurants-f0atwy0k5k_1781281417460.webp";

// Food images
import food1 from "@assets/ufc-restaurant-solapur-solapur-restaurants-viasnx0as1_1781282083795.avif";
import food2 from "@assets/ufc-restaurant-solapur-solapur-restaurants-f0atwy0k5k_1781282086607.webp";
import food3 from "@assets/ufc-restaurant-solapur-solapur-restaurants-TsGKhqPqHe_1781282088574.jpg";
import food4 from "@assets/ufc-restaurant-solapur-solapur-restaurants-qBOZn4KeQg_1781282094268.avif";
import food5 from "@assets/ufc-restaurant-solapur-solapur-restaurants-matNNIlj19_1781282169896.jpg";
import food6 from "@assets/images_1781283047795.jpg";
import food7 from "@assets/images_1781283058534.jpg";
import food8 from "@assets/ufc-restaurant-solapur-solapur-restaurants-dbt1eag5b6_1781283429624.jpg";

// Ambience images
import amb1 from "@assets/ufc-restaurant-solapur-sadar-bazar-solapur-restaurants-uhmin40_1781282979475.jpg";
import amb2 from "@assets/ufc-restaurant-solapur-sadar-bazar-solapur-restaurants-al6ag47_1781282982714.jpg";
import amb3 from "@assets/images_1781283027489.jpg";
import amb4 from "@assets/images_1781283035439.jpg";
import amb5 from "@assets/images_1781283062163.jpg";
import amb6 from "@assets/images_1781283080343.jpg";

// Menu card images (deduplicated, fresh set)
import menuCover from "@assets/ufc-restaurant-solapur-solapur-restaurants-7hgxccc8q1_1781283364865.jpg";
import menuFried from "@assets/ufc-restaurant-solapur-solapur-restaurants-lgzw5mxjdc_1781283396100.jpg";
import menuPizza from "@assets/ufc-restaurant-solapur-solapur-restaurants-8gkais29yh_1781283404861.jpg";
import menuChicken from "@assets/ufc-restaurant-solapur-solapur-restaurants-q0awk54lnx_1781283415324.jpg";
import menuBreads from "@assets/ufc-restaurant-solapur-solapur-restaurants-03s1zuzurc_1781283418822.jpg";
import menuDrinks from "@assets/ufc-restaurant-solapur-solapur-restaurants-ejkjerpscp_1781283421688.jpg";

const WHATSAPP_LINK = "https://wa.me/919970715326";

type MenuType = "veg" | "non-veg" | "both";
const menuData: { category: string; type: MenuType; items: { name: string; price: number }[] }[] = [
  {
    category: "CRISPY CHICKEN",
    type: "non-veg",
    items: [
      { name: "Crispy Chicken Pops", price: 120 },
      { name: "Crispy Fried Chicken 2 pcs", price: 190 },
      { name: "Crispy Fried Chicken 4 pcs", price: 360 },
      { name: "Crispy Fried Chicken 6 pcs", price: 470 },
      { name: "Crispy Fried Chicken 8 pcs", price: 620 },
      { name: "Crispy Fried Chicken 10 pcs", price: 720 },
      { name: "Crispy Chicken Wings 3 pcs", price: 130 },
      { name: "Crispy Chicken Wings 6 pcs", price: 230 },
      { name: "Crispy Chicken Strips 3 pcs", price: 130 },
      { name: "Crispy Chicken Strips 6 pcs", price: 230 },
    ],
  },
  {
    category: "FRIED SPECIAL – VEG",
    type: "veg",
    items: [
      { name: "French Fries", price: 100 },
      { name: "Fried Cheese Corn Pops 9 pcs", price: 140 },
      { name: "Fried Jalapeno Poppers 8 pcs", price: 140 },
      { name: "Fried Pizza Fingers 8 pcs", price: 140 },
    ],
  },
  {
    category: "FRIED SPECIAL – NON-VEG",
    type: "non-veg",
    items: [
      { name: "Chicken Fries", price: 180 },
      { name: "Fried Chicken Nuggets 10 pcs", price: 180 },
      { name: "Fried Chicken Garlic Fingers 8 pcs", price: 180 },
      { name: "Fried Chicken Breast Strips 4 pcs", price: 200 },
      { name: "Fried Chicken Seekh Kebab 4 pcs", price: 220 },
    ],
  },
  {
    category: "BURGERS – VEG",
    type: "veg",
    items: [
      { name: "Aloo Tikki Burger", price: 80 },
      { name: "Herb Chilli Burger", price: 120 },
      { name: "Veg Cheese Burger", price: 130 },
      { name: "Crispy Paneer Burger", price: 150 },
      { name: "Double Decker Burger", price: 180 },
    ],
  },
  {
    category: "BURGERS – NON-VEG",
    type: "non-veg",
    items: [
      { name: "Chicken Patty Burger", price: 150 },
      { name: "Crispy Chicken Burger", price: 160 },
      { name: "Chicken Cheese Burger", price: 160 },
      { name: "Chicken Tower Burger", price: 200 },
      { name: "Chicken Double Patty", price: 200 },
    ],
  },
  {
    category: "SPECIAL PIZZA – VEG",
    type: "veg",
    items: [
      { name: "Margherita Pizza", price: 180 },
      { name: "Cheese Corn Delight Pizza", price: 180 },
      { name: "Classic Veggie Pizza", price: 190 },
      { name: "Veggie Paneer Pizza", price: 200 },
      { name: "Veggie Mexican Pizza", price: 220 },
      { name: "Paneer Tikka Pizza", price: 230 },
      { name: "Peri Peri Paneer Pizza", price: 240 },
      { name: "Exotic Veggie Pizza", price: 240 },
    ],
  },
  {
    category: "SPECIAL PIZZA – NON-VEG",
    type: "non-veg",
    items: [
      { name: "Classic Chicken Pizza", price: 200 },
      { name: "Roasted Chicken Pizza", price: 220 },
      { name: "Spicy Chicken Pizza", price: 240 },
      { name: "Chicken Tikka Pizza", price: 260 },
      { name: "Peri Peri Chicken Pizza", price: 270 },
      { name: "Smokey BBQ Pizza", price: 270 },
      { name: "Chicken Mexican", price: 300 },
      { name: "Butter Chicken Pizza", price: 300 },
    ],
  },
  {
    category: "ROLL's – VEG",
    type: "veg",
    items: [
      { name: "Veg Cheese Roll", price: 110 },
      { name: "Veg Jalapeno Roll", price: 110 },
      { name: "Crispy Paneer Roll", price: 140 },
      { name: "Paneer Chilli Roll", price: 140 },
    ],
  },
  {
    category: "ROLL's – NON-VEG",
    type: "non-veg",
    items: [
      { name: "Chicken Cheese Roll", price: 130 },
      { name: "Crispy Chicken Roll", price: 130 },
      { name: "Chicken Jalapeno Roll", price: 140 },
      { name: "Crispy Chicken Jalapeno", price: 140 },
      { name: "Chicken Mexican Roll", price: 150 },
      { name: "Crispy Chicken Mexican", price: 150 },
    ],
  },
  {
    category: "SANDWICH – VEG",
    type: "veg",
    items: [
      { name: "Veg Sandwich", price: 80 },
      { name: "Veg Cheese Grill Sandwich", price: 100 },
      { name: "Cheese Corn Grill Sandwich", price: 110 },
      { name: "Paneer Tikka Sandwich", price: 140 },
      { name: "Peri Peri Paneer Sandwich", price: 140 },
      { name: "Veg Italian Sandwich", price: 150 },
      { name: "Special Club Sandwich", price: 180 },
    ],
  },
  {
    category: "SANDWICH – NON-VEG",
    type: "non-veg",
    items: [
      { name: "Cheesy Chicken Sandwich", price: 150 },
      { name: "Chicken Italian Sandwich", price: 160 },
      { name: "Peri Peri Chicken Sandwich", price: 170 },
      { name: "Chicken Tikka Sandwich", price: 170 },
      { name: "Chicken Club Sandwich", price: 190 },
    ],
  },
  {
    category: "BREADS",
    type: "veg",
    items: [
      { name: "Garlic Bread", price: 70 },
      { name: "Cheese Garlic Bread", price: 90 },
      { name: "Cheese Corn Bread", price: 100 },
    ],
  },
  {
    category: "PASTA SPECIAL",
    type: "veg",
    items: [
      { name: "Red Sauce Pasta", price: 170 },
      { name: "White Sauce Pasta", price: 180 },
    ],
  },
  {
    category: "SPECIAL OFFER – 1 KG",
    type: "non-veg",
    items: [
      { name: "Crispy Fried Chicken + Pepsi", price: 750 },
      { name: "Crispy Chicken Wings + Pepsi", price: 780 },
      { name: "Crispy Chicken Strips", price: 880 },
    ],
  },
  {
    category: "SPECIAL OFFER – COMBO's",
    type: "non-veg",
    items: [
      { name: "Crispy Fried Chicken 2 pcs + Crispy Chicken Pops + Pepsi", price: 330 },
      { name: "Crispy Chicken Wings 6 pcs + Crispy Chicken Strips 3 pcs + Pepsi", price: 380 },
      { name: "Crispy Chicken Strips 6 pcs + Crispy Chicken Wings 3 pcs + Pepsi", price: 380 },
    ],
  },
  {
    category: "UFC SPECIAL – BUCKET",
    type: "non-veg",
    items: [
      { name: "Crispy Fried Chicken 2 pcs + Crispy Chicken Wings 6 pcs + Crispy Chicken Strips 6 pcs + Pepsi", price: 650 },
    ],
  },
  {
    category: "BEVERAGES",
    type: "both",
    items: [
      { name: "Chocolate Cold Coffee", price: 80 },
      { name: "Oreo Cold Coffee", price: 100 },
      { name: "Kit-Kat Cold Coffee", price: 100 },
    ],
  },
  {
    category: "MILKSHAKES",
    type: "both",
    items: [
      { name: "Mava Milkshake", price: 80 },
      { name: "Chocolate Milkshake", price: 90 },
      { name: "Butterscotch Milkshake", price: 100 },
      { name: "Fresh Rose Milkshake", price: 100 },
    ],
  },
  {
    category: "MOJITO's",
    type: "both",
    items: [
      { name: "Cool Mint", price: 80 },
      { name: "Lemon Cordial", price: 80 },
      { name: "Bluemania", price: 90 },
      { name: "Green Apple", price: 90 },
    ],
  },
];

type GalleryCategory = "all" | "food" | "ambience" | "menu";

const allGalleryImages: { src: string; label: string; category: GalleryCategory }[] = [
  // Food
  { src: food1, label: "Fresh from the Kitchen", category: "food" },
  { src: food2, label: "Spicy Chicken Biryani", category: "food" },
  { src: food3, label: "Peri Peri Pizza", category: "food" },
  { src: food4, label: "UFC Special", category: "food" },
  { src: food5, label: "Crispy Chicken Strips", category: "food" },
  { src: food6, label: "Crispy Chicken Burger", category: "food" },
  { src: food7, label: "UFC Pizza Boxes", category: "food" },
  { src: food8, label: "Burgers & Bucket Meal", category: "food" },
  // Ambience
  { src: amb1, label: "Restaurant Interior", category: "ambience" },
  { src: amb2, label: "Order & Pickup Counter", category: "ambience" },
  { src: amb3, label: "Art Wall & Seating", category: "ambience" },
  { src: amb4, label: "UFC Restaurant Facade", category: "ambience" },
  { src: amb5, label: "Birthday Celebration", category: "ambience" },
  { src: amb6, label: "Dining Area", category: "ambience" },
  // Menu
  { src: menuCover, label: "Menu Cover", category: "menu" },
  { src: menuFried, label: "Fried Special & Burgers", category: "menu" },
  { src: menuPizza, label: "Special Pizza & Rolls", category: "menu" },
  { src: menuChicken, label: "Crispy Chicken & Combos", category: "menu" },
  { src: menuBreads, label: "Breads & Sandwiches", category: "menu" },
  { src: menuDrinks, label: "Beverages & Milkshakes", category: "menu" },
];

const reviews = [
  {
    name: "Tasty Traveler",
    badge: "Local Guide",
    rating: 5,
    time: "a year ago",
    text: "Craving KFC-style chicken? Then UFC Chicken is the place to be! Their chicken is just as good — if not better — in both taste and price. Definitely worth trying their chicken bucket, chicken wings, and more.",
  },
  {
    name: "UNKNOWN",
    badge: "Local Guide",
    rating: 5,
    time: "2 years ago",
    text: "It's a nice Halal cafe for non veg lovers, you can also get veg items here. Atmosphere and the service was too good. Loved the taste. Must try: chicken sandwich!",
  },
  {
    name: "Tausifpasha Peerjade",
    badge: "Local Guide",
    rating: 4,
    time: "4 years ago",
    text: "Food is delicious, ambience is excellent, service is bit slow but worth waiting. Best for both families and couples. Must visit!",
  },
  {
    name: "Saba Shaikh",
    badge: "Customer",
    rating: 5,
    time: "a year ago",
    text: "The best and most comfortable place to hangout with friends and family. And must try their chicken popcorns.",
  },
  {
    name: "Mangesh Ghodke",
    badge: "Local Guide",
    rating: 5,
    time: "2 years ago",
    text: "Compared to KFC in Solapur, UFC serves fresh food. Burger and fried chicken were served fresh and hot. Please visit and do check out.",
  },
  {
    name: "Adnan Siddiqui",
    badge: "Local Guide",
    rating: 5,
    time: "10 months ago",
    text: "Taste, service, ambiance and prices are also pretty justified. Great experience overall.",
  },
  {
    name: "Gulam Bhai",
    badge: "Local Guide",
    rating: 5,
    time: "6 months ago",
    text: "Good Experience, Nice Food, So Friendly Staff. Dine in experience was excellent.",
  },
  {
    name: "Yusufpasha Peerjade",
    badge: "Local Guide",
    rating: 5,
    time: "3 years ago",
    text: "I've visited UFC several times — the combination of burgers, pizzas, fried chickens and cold beverages are simply awesome. The food is delicious.",
  },
];

function StarRating({ rating, small = false }: { rating: number; small?: boolean }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${small ? "w-3.5 h-3.5" : "w-5 h-5"} ${s <= rating ? "fill-accent text-accent" : "fill-white/10 text-white/20"}`}
        />
      ))}
    </div>
  );
}

function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: typeof allGalleryImages;
  startIndex: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(startIndex);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center"
      onClick={onClose}
      data-testid="lightbox-overlay"
    >
      <button
        data-testid="lightbox-close"
        onClick={onClose}
        className="absolute top-5 right-5 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
      >
        <X className="w-7 h-7" />
      </button>

      <button
        data-testid="lightbox-prev"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-4 md:left-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors z-10"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button
        data-testid="lightbox-next"
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-4 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors z-10"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="max-w-5xl max-h-[85vh] w-full mx-16 md:mx-24 flex flex-col items-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[current].src}
            alt={images[current].label}
            className="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl object-contain"
          />
          <div className="text-center">
            <p className="text-white/90 font-semibold text-lg">{images[current].label}</p>
            <p className="text-white/40 text-sm mt-1">{current + 1} / {images.length}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-primary w-6" : "bg-white/30 hover:bg-white/60"}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<GalleryCategory>("all");
  const [menuFilter, setMenuFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [showAllMenu, setShowAllMenu] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);

  const DEFAULT_MENU_CATEGORIES = [
    "CRISPY CHICKEN",
    "FRIED SPECIAL – VEG",
    "FRIED SPECIAL – NON-VEG",
    "BURGERS – VEG",
    "BURGERS – NON-VEG",
  ];

  const menuViewMoreRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 160]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = ["home", "about", "menu", "gallery", "reviews", "contact"];

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary selection:text-white flex flex-col font-sans relative overflow-x-hidden">

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={allGalleryImages}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>

      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollTo("hero")}
            data-testid="nav-logo"
          >
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden border-2 border-primary shadow-[0_0_12px_rgba(220,38,38,0.5)] group-hover:shadow-[0_0_20px_rgba(220,38,38,0.7)] transition-all duration-300 bg-white">
              <img src={ufcLogo} alt="UFC Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-serif font-bold text-xl md:text-2xl tracking-wide text-white group-hover:text-primary transition-colors duration-300">
              UFC
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                onClick={() => scrollTo(item === "home" ? "hero" : item)}
                className="text-sm font-medium text-white/70 hover:text-accent transition-colors uppercase tracking-wider"
                data-testid={`nav-${item}`}
              >
                {item}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4"
            >
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold flex items-center gap-2 rounded-full px-6 shadow-[0_0_14px_rgba(220,38,38,0.4)] hover:shadow-[0_0_22px_rgba(220,38,38,0.6)] transition-shadow">
                <SiWhatsapp className="w-4 h-4" />
                Order Now
              </Button>
            </motion.a>
          </nav>

          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden absolute top-full left-0 w-full bg-background/98 backdrop-blur-md border-b border-white/10 shadow-2xl"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollTo(item === "home" ? "hero" : item)}
                    className="text-left px-4 py-3 text-base font-medium text-white/80 hover:text-accent hover:bg-white/5 rounded-lg uppercase tracking-wider transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-2 px-2">
                  <Button className="w-full bg-primary text-white font-semibold flex items-center justify-center gap-2 rounded-full py-6">
                    <SiWhatsapp className="w-5 h-5" />
                    Order on WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0 scale-110">
          <img
            src={heroAsset}
            alt="UFC Fried Chicken"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-36 h-36 md:w-52 md:h-52 rounded-full border-4 border-primary bg-white overflow-hidden shadow-[0_0_60px_rgba(220,38,38,0.5)] mb-10"
          >
            <img src={ufcLogo} alt="UFC Unique Fried Chicken" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent font-semibold tracking-widest uppercase text-sm">Solapur's Finest</span>
            <div className="h-px w-12 bg-accent" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-5 drop-shadow-lg leading-tight"
          >
            Taste the <span className="text-primary italic">Legend</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="text-lg md:text-2xl text-white/80 max-w-2xl font-light mb-12 leading-relaxed"
          >
            Solapur's most beloved crispy fried chicken. Bold flavors, premium quality, undeniably unique.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 py-7 text-xl rounded-full shadow-[0_0_28px_rgba(220,38,38,0.55)] hover:shadow-[0_0_40px_rgba(220,38,38,0.75)] transition-all duration-300 group">
                <SiWhatsapp className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                Order on WhatsApp
              </Button>
            </a>
            <button
              onClick={() => scrollTo("menu")}
              className="text-white/70 hover:text-white font-medium text-lg flex items-center gap-2 hover:gap-3 transition-all duration-300"
            >
              View Menu
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 flex gap-12"
          >
            {[
              { value: "4.0", label: "Google Rating" },
              { value: "143+", label: "Reviews" },
              { value: "Halal", label: "Certified" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-white/50 text-sm uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/30 animate-pulse" />
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-28 bg-background relative border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.06),transparent_70%)]" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-6 shadow-[0_0_60px_rgba(220,38,38,0.2)] flex items-center justify-center aspect-square max-w-sm mx-auto">
                  <img
                    src={ufcLogo}
                    alt="UFC Brand"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:w-1/2 flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-0.5 bg-primary" />
                <span className="text-accent font-semibold tracking-widest uppercase text-sm">Our Story</span>
              </div>

              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
                More than just food.<br />
                <span className="text-primary italic">It's a legacy.</span>
              </h2>

              <p className="text-white/65 text-lg leading-relaxed">
                Unique Fried Chicken (UFC) brings a premium yet approachable experience to Solapur. We pride ourselves on serving mouth-wateringly crispy chicken that brings families and friends together — bold flavors, every single time.
              </p>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-5 mt-2"
              >
                {[
                  { title: "Halal Certified", desc: "100% Halal premium quality chicken." },
                  { title: "Family Friendly", desc: "A warm environment for everyone." },
                  { title: "Dine-In & Drive-Thru", desc: "Enjoy here or grab it on the go." },
                  { title: "Fast Delivery", desc: "Hot and crispy, straight to your door." },
                ].map((f, i) => (
                  <motion.div key={i} variants={itemVariants} className="flex flex-col gap-1.5 p-4 rounded-xl bg-white/4 border border-white/8 hover:border-primary/30 transition-colors duration-300">
                    <h4 className="text-accent font-semibold">{f.title}</h4>
                    <p className="text-white/55 text-sm">{f.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-28 bg-card relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.04),transparent_70%)]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-10 bg-primary" />
              <span className="text-accent font-semibold tracking-widest uppercase text-sm">What We Serve</span>
              <div className="h-px w-10 bg-primary" />
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-5">
              The <span className="text-primary">Menu</span>
            </h2>
            <p className="text-white/60 text-lg">
              Indulge in our carefully crafted selection of crispy delights, refreshing beverages, and special combos.
            </p>
          </motion.div>

          {/* Veg / Non-Veg Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex gap-2 p-1.5 bg-white/5 rounded-full border border-white/10">
              {(["all", "veg", "non-veg"] as const).map((f) => (
                <button
                  key={f}
                  data-testid={`menu-filter-${f}`}
                  onClick={() => { setMenuFilter(f); setShowAllMenu(false); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    menuFilter === f
                      ? f === "veg"
                        ? "bg-green-600 text-white shadow-[0_0_14px_rgba(22,163,74,0.5)]"
                        : f === "non-veg"
                        ? "bg-primary text-white shadow-[0_0_14px_rgba(220,38,38,0.5)]"
                        : "bg-white/15 text-white"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {f === "veg" && (
                    <span className="w-3 h-3 rounded-sm border-2 border-green-400 flex items-center justify-center shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    </span>
                  )}
                  {f === "non-veg" && (
                    <span className="w-3 h-3 rounded-sm border-2 border-primary flex items-center justify-center shrink-0">
                      <span className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-primary" />
                    </span>
                  )}
                  {f === "all" ? "All Items" : f === "veg" ? "Veg" : "Non-Veg"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={menuFilter}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
            >
              {menuData
                .filter(cat =>
                  menuFilter === "all" ||
                  cat.type === menuFilter ||
                  cat.type === "both"
                )
                .filter(cat =>
                  showAllMenu || DEFAULT_MENU_CATEGORIES.includes(cat.category)
                )
                .map((category, idx) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2.5 shrink-0">
                        {category.type === "veg" && (
                          <span className="w-4 h-4 rounded-sm border-2 border-green-400 flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full bg-green-400" />
                          </span>
                        )}
                        {category.type === "non-veg" && (
                          <span className="w-4 h-4 rounded-sm border-2 border-primary flex items-center justify-center">
                            <span className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-primary" />
                          </span>
                        )}
                        <h3 className="font-serif text-xl md:text-2xl text-accent font-bold">{category.category}</h3>
                      </div>
                      <div className="flex-1 h-px bg-white/8" />
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {category.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-end justify-between group py-0.5"
                        >
                          <div className="flex-1 flex items-end gap-2">
                            <span className="text-base font-medium text-white/75 group-hover:text-white transition-colors duration-200">
                              {item.name}
                            </span>
                            <div className="flex-1 border-b border-dotted border-white/10 mb-1 mx-2" />
                          </div>
                          <div className="font-bold text-base text-accent whitespace-nowrap ml-2">
                            ₹{item.price}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>

          {/* View More / View Less menu */}
          <div ref={menuViewMoreRef} className="mt-12 flex justify-center">
            <button
              onClick={() => {
                if (!showAllMenu) {
                  const savedY = window.scrollY;
                  setShowAllMenu(true);
                  requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                      window.scrollTo({ top: savedY, behavior: "instant" });
                    });
                  });
                } else {
                  setShowAllMenu(false);
                }
              }}
              className="group flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]"
            >
              {showAllMenu ? (
                <>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                  Show Less
                </>
              ) : (
                <>
                  View Full Menu
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </>
              )}
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 text-center"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 py-7 text-xl rounded-full shadow-[0_0_24px_rgba(220,38,38,0.45)] hover:shadow-[0_0_36px_rgba(220,38,38,0.65)] transition-all duration-300 group">
                <SiWhatsapp className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                Order From Menu
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-primary" />
              <span className="text-accent font-semibold tracking-widest uppercase text-sm">Photo Gallery</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
              Feast Your <span className="text-primary">Eyes</span>
            </h2>
            <p className="text-white/55 text-lg mt-3 max-w-xl">
              Real food, real flavor. Tap any image to view it fullscreen.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex gap-2 flex-wrap mb-10"
          >
            {(["all", "food", "ambience", "menu"] as GalleryCategory[]).map((tab) => {
              const count = tab === "all" ? allGalleryImages.length : allGalleryImages.filter(i => i.category === tab).length;
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  data-testid={`gallery-tab-${tab}`}
                  onClick={() => { setActiveTab(tab); setShowAllGallery(false); }}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-white shadow-[0_0_18px_rgba(220,38,38,0.45)]"
                      : "bg-white/6 text-white/60 hover:bg-white/12 hover:text-white border border-white/10"
                  }`}
                >
                  {tab === "all" ? "All" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  <span className={`ml-2 text-xs ${isActive ? "text-white/80" : "text-white/35"}`}>
                    ({count})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="gallery-tab-indicator"
                      className="absolute inset-0 rounded-full bg-primary -z-10"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Image Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className={`grid gap-3 md:gap-4 ${
                activeTab === "menu"
                  ? "grid-cols-2 md:grid-cols-3"
                  : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {allGalleryImages
                .filter(img => activeTab === "all" || img.category === activeTab)
                .slice(0, showAllGallery ? undefined : 9)
                .map((item, i) => {
                  const globalIndex = allGalleryImages.indexOf(item);
                  const isMenu = item.category === "menu";
                  return (
                    <motion.div
                      key={globalIndex}
                      initial={{ opacity: 0, scale: 0.93 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.045 }}
                      data-testid={`gallery-img-${globalIndex}`}
                      className={`group relative overflow-hidden rounded-xl bg-card cursor-pointer ${
                        isMenu ? "aspect-[3/4]" : "aspect-square"
                      }`}
                      onClick={() => setLightboxIndex(globalIndex)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white font-semibold text-sm leading-snug">{item.label}</span>
                      </div>
                      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ZoomIn className="w-4 h-4 text-white" />
                      </div>
                      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          item.category === "food" ? "bg-primary/80 text-white" :
                          item.category === "ambience" ? "bg-accent/80 text-black" :
                          "bg-white/20 text-white"
                        }`}>
                          {item.category}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
            </motion.div>
          </AnimatePresence>

          {/* View More / View Less */}
          {allGalleryImages.filter(img => activeTab === "all" || img.category === activeTab).length > 9 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10 flex justify-center"
            >
              <button
                onClick={() => setShowAllGallery(prev => !prev)}
                className="group flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]"
              >
                {showAllGallery ? (
                  <>
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                    Show Less
                  </>
                ) : (
                  <>
                    View More
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </>
                )}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-28 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.07),transparent_65%)]" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-10 bg-primary" />
              <span className="text-accent font-semibold tracking-widest uppercase text-sm">What People Say</span>
              <div className="h-px w-10 bg-primary" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Guest <span className="text-primary">Reviews</span>
            </h2>

            <div className="flex items-center justify-center gap-5 flex-wrap">
              <div className="flex flex-col items-center">
                <span className="font-serif text-6xl font-bold text-primary">4.0</span>
                <StarRating rating={4} />
                <span className="text-white/50 text-sm mt-2">143 reviews on Google</span>
              </div>
              <div className="hidden md:block w-px h-20 bg-white/10" />
              <div className="flex flex-col gap-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct = star === 5 ? 55 : star === 4 ? 25 : star === 3 ? 10 : star === 2 ? 5 : 5;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-white/50 text-sm w-3">{star}</span>
                      <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                      <div className="w-28 md:w-40 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: (5 - star) * 0.1, ease: "easeOut" }}
                          className="h-full bg-accent rounded-full"
                        />
                      </div>
                      <span className="text-white/30 text-xs">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                data-testid={`review-card-${i}`}
                className="bg-background border border-white/8 rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/25 hover:shadow-[0_0_30px_rgba(220,38,38,0.08)] transition-all duration-400"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {review.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{review.name}</p>
                    <p className="text-white/40 text-xs">{review.badge}</p>
                  </div>
                  <StarRating rating={review.rating} small />
                </div>

                <p className="text-white/65 text-sm leading-relaxed flex-1">
                  "{review.text}"
                </p>

                <p className="text-white/30 text-xs">{review.time}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-14 text-center"
          >
            <p className="text-white/40 text-sm">
              Reviews sourced from Google Maps. Rating: 4.0 / 5 · 143 reviews
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-28 bg-background border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/4 -skew-x-12 transform origin-top" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-primary" />
              <span className="text-accent font-semibold tracking-widest uppercase text-sm">Find Us</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
              Visit <span className="text-primary">Us</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              {[
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: "Location",
                  content: (
                    <>
                      Shop no. 3, 4, 5, Uma Sahkari Gruh Nirman Sanstha,<br />
                      plot no. 1, Solapur – 413 003
                      <span className="text-sm text-white/40 mt-1 block">(Also near Ratandeep Housing Society, Civil Lines)</span>
                    </>
                  ),
                },
                {
                  icon: <Clock className="w-6 h-6" />,
                  title: "Hours",
                  content: <>Open daily · Closes at 11:00 PM</>,
                },
                {
                  icon: <Phone className="w-6 h-6" />,
                  title: "Call Us",
                  content: (
                    <>
                      <a href="tel:+919970715326" className="hover:text-primary transition-colors block">+91 9970715326</a>
                      <a href="tel:+919860202973" className="hover:text-primary transition-colors block">+91 9860202973</a>
                    </>
                  ),
                },
              ].map((item, i) => (
                <motion.div key={i} variants={itemVariants} className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/12 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-white/65 leading-relaxed">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card rounded-2xl p-8 md:p-10 border border-white/8 shadow-2xl flex flex-col justify-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-white overflow-hidden border-2 border-primary">
                <img src={ufcLogo} alt="UFC" className="w-full h-full object-contain" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-white">Craving some chicken?</h3>
              <p className="text-white/60 leading-relaxed">
                Skip the wait. Message us on WhatsApp and we'll have your order hot and ready for pickup or delivery.
              </p>

              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block" data-testid="contact-whatsapp-btn">
                <Button className="w-full bg-[#25D366] hover:bg-[#1db954] text-white py-8 text-xl font-bold rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]">
                  <SiWhatsapp className="w-8 h-8" />
                  Order via WhatsApp
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden bg-white">
                <img src={ufcLogo} alt="UFC Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-serif font-bold text-xl tracking-wide text-white">
                UFC — Unique Fried Chicken
              </span>
            </div>

            <div className="flex gap-6 flex-wrap justify-center">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item === "home" ? "hero" : item)}
                  className="text-white/40 hover:text-white uppercase text-xs tracking-wider font-semibold transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="text-white/25 text-xs">
              © {new Date().getFullYear()} UFC Solapur. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.5)] flex items-center gap-3 px-5 py-4 font-semibold text-sm hover:shadow-[0_4px_32px_rgba(37,211,102,0.7)] transition-shadow"
        initial={{ opacity: 0, scale: 0, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 220, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        data-testid="floating-whatsapp"
      >
        <SiWhatsapp className="w-6 h-6" />
        <span className="hidden sm:inline">Order Now</span>
      </motion.a>
    </div>
  );
}
