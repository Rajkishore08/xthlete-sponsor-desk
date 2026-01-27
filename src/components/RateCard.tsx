import { motion } from "framer-motion";
import { Check, Store, Flag, Users, Award, Video, Shirt, Trophy, Gamepad2, Film, MonitorPlay, FileText, Eye } from "lucide-react";

const rateCardItems = [
  {
    icon: Store,
    title: "Basic Stall Presence",
    price: "₹3,000",
    features: [
      "Dedicated stall space inside the venue",
      "Direct interaction with players & parents",
      "Ideal for sampling, demos, and leads",
      "High engagement during peak hours"
    ]
  },
  {
    icon: Flag,
    title: "Standee Banner Visibility",
    price: "₹3,000",
    features: [
      "One standee in a high-footfall area",
      "Continuous visual brand recall",
      "Seen multiple times by attendees",
      "Strong offline visibility"
    ]
  },
  {
    icon: Users,
    title: "Stall Labour Support",
    price: "₹3,000",
    features: [
      "Organizer-provided staff for stall",
      "No manpower required from brand",
      "Smooth and professional handling",
      "Focus purely on engagement"
    ]
  },
  {
    icon: Award,
    title: "Certificate Inclusion",
    price: "₹3,000",
    features: [
      "Logo printed on all certificates",
      "Certificates retained post-event",
      "Long-term home & academy recall",
      "Subtle but lasting branding"
    ],
    tag: "Long-Term Recall"
  },
  {
    icon: Video,
    title: "Reel Collaboration",
    price: "₹4,000",
    features: [
      "Brand featured in official event reel",
      "Posted on Xthlete social platforms",
      "Sports-focused organic audience",
      "Builds trust via association"
    ]
  },
  {
    icon: Shirt,
    title: "Winner / Runner T-Shirt Branding",
    price: "₹5,000",
    features: [
      "Logo on winner & runner apparel",
      "High visibility during prize ceremony",
      "Prominent in photos & reels",
      "Premium performance association"
    ]
  },
  {
    icon: Trophy,
    title: "Trophy Branding",
    price: "₹6,000",
    features: [
      "Logo displayed on all trophies",
      "Highlighted during award moments",
      "Strong prestige & authority recall",
      "One of the highest-impact assets"
    ],
    tag: "High Recall Asset"
  },
  {
    icon: Gamepad2,
    title: "Fun Games with Stall Package",
    price: "₹6,000",
    features: [
      "Interactive games at brand stall",
      "Increases footfall & dwell time",
      "Engages kids, parents & coaches",
      "Creates memorable brand moments"
    ]
  },
  {
    icon: Film,
    title: "2 Dedicated Promotional Reels",
    price: "₹7,000",
    features: [
      "Professionally shot brand reels",
      "Includes testimonial & highlights",
      "Reusable for ads & social media",
      "Strong storytelling & credibility"
    ]
  },
  {
    icon: MonitorPlay,
    title: "Website Popup Ad (Per Match)",
    price: "₹3,000",
    features: [
      "Popup shown during match flow",
      "Appears at high-attention moments",
      "Direct digital exposure to users",
      "Short, impactful visibility"
    ]
  },
  {
    icon: MonitorPlay,
    title: "Website Popup Ad (1 Month)",
    price: "₹8,000",
    features: [
      "Continuous popup for one month",
      "Seen across multiple user visits",
      "Reaches players & parents repeatedly",
      "Strong digital recall"
    ]
  },
  {
    icon: FileText,
    title: "Flyers / Posters Distribution",
    price: "₹3,000",
    features: [
      "Physical distribution at venue",
      "Direct reach to local sports crowd",
      "Supports offline inquiries",
      "Best paired with stall"
    ]
  },
  {
    icon: Eye,
    title: "5-sec No-Skip Popup",
    price: "₹6,000",
    features: [
      "Forced-view digital placement",
      "Cannot be skipped by users",
      "Guaranteed brand attention",
      "Highest-impact digital asset"
    ],
    tag: "High Attention Digital Asset",
    highlight: true
  }
];

const RateCard = () => {
  return (
    <section id="rate-card" className="py-24 bg-background">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">
            BRAND <span className="text-gradient-primary">RATE CARD</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            All prices below are per tournament unless mentioned otherwise. 
            Choose exactly what fits your marketing objective and budget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rateCardItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`card-elevated p-6 relative ${item.highlight ? 'border-primary/50 shadow-glow' : ''}`}
            >
              {item.tag && (
                <span className={`absolute -top-3 right-4 ${item.highlight ? 'badge-popular' : 'bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full'}`}>
                  {item.tag}
                </span>
              )}
              
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${item.highlight ? 'bg-primary/20' : 'bg-secondary'}`}>
                  <item.icon className={`w-6 h-6 ${item.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg leading-tight">{item.title}</h3>
                  <div className={`text-2xl font-bold mt-1 ${item.highlight ? 'text-primary' : 'text-foreground'}`}>
                    {item.price}
                  </div>
                </div>
              </div>
              
              <ul className="space-y-2">
                {item.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RateCard;
