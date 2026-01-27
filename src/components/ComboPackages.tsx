import { motion } from "framer-motion";
import { Check, Zap, Star, Crown, Rocket } from "lucide-react";

const packages = [
  {
    icon: Zap,
    name: "Starter Visibility Pack",
    bestFor: "First-time sponsors, local academies, small businesses",
    includes: [
      "Certificate Inclusion",
      "Standee Banner Visibility",
      "Website Popup Ad (Per Match)"
    ],
    delivers: [
      "Offline + digital brand presence",
      "Repeated recall among players & parents",
      "Low-risk entry into sports marketing"
    ],
    singlePrice: "₹7,000",
    seriesPrice: "₹18,000",
    savings: "Save ₹17,000",
    color: "primary"
  },
  {
    icon: Star,
    name: "Engagement Pack",
    bestFor: "Brands looking for interaction + social presence",
    includes: [
      "Basic Stall Presence",
      "Stall Labour Support",
      "Reel Collaboration",
      "Certificate Inclusion"
    ],
    delivers: [
      "Direct interaction with sports families",
      "One reel per event for social continuity",
      "Zero operational hassle for the brand"
    ],
    singlePrice: "₹12,000",
    seriesPrice: "₹30,000",
    savings: "Most Chosen Pack",
    popular: true,
    color: "primary"
  },
  {
    icon: Crown,
    name: "Performance & Content Pack",
    bestFor: "D2C brands, sportswear, nutrition, service brands",
    includes: [
      "Winner / Runner T-Shirt Branding",
      "Trophy Branding",
      "Reel Collaboration",
      "2 Dedicated Promotional Reels"
    ],
    delivers: [
      "Strong association with winners",
      "High-quality, reusable brand content",
      "Credibility + performance positioning"
    ],
    singlePrice: "₹20,000",
    seriesPrice: "₹48,000",
    savings: "Consistent winner association",
    color: "accent"
  },
  {
    icon: Rocket,
    name: "Dominance Series Partner",
    bestFor: "Brands seeking maximum recall & category leadership",
    includes: [
      "Fun Games with Stall Package",
      "Trophy Branding",
      "Winner / Runner T-Shirt Branding",
      "Reel Collaboration (every event)",
      "2 Dedicated Promotional Reels",
      "Website Popup Ad (1 Month)",
      "5-sec No-Skip Popup (Per Match)"
    ],
    delivers: [
      "Physical + digital + forced visibility",
      "Maximum repetition across the series",
      "Strong dominance perception"
    ],
    singlePrice: "₹30,000",
    seriesPrice: "₹75,000",
    savings: "Only 1 brand allowed per series",
    exclusive: true,
    color: "accent"
  }
];

const ComboPackages = () => {
  return (
    <section id="packages" className="py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">
            COMBO <span className="text-gradient-gold">PACKAGES</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Series packages are designed for brands that want consistent recall 
            and better value through repeated exposure across 5 tournaments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`card-elevated p-8 relative overflow-hidden ${
                pkg.exclusive ? 'border-accent/50 shadow-glow-gold' : 
                pkg.popular ? 'border-primary/50 shadow-glow' : ''
              }`}
            >
              {/* Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0">
                  <div className="badge-popular px-4 py-2 rounded-bl-xl rounded-tr-xl">
                    MOST POPULAR
                  </div>
                </div>
              )}
              {pkg.exclusive && (
                <div className="absolute top-0 right-0">
                  <div className="badge-exclusive px-4 py-2 rounded-bl-xl rounded-tr-xl">
                    EXCLUSIVE
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                  pkg.color === 'accent' ? 'bg-accent/20' : 'bg-primary/20'
                }`}>
                  <pkg.icon className={`w-7 h-7 ${pkg.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-foreground">{pkg.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">Best for: {pkg.bestFor}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Includes</h4>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Delivers</h4>
                  <ul className="space-y-2">
                    {pkg.delivers.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${pkg.color === 'accent' ? 'bg-accent' : 'bg-primary'}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 pt-6 border-t border-border">
                <div className="flex gap-6">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">1 Tournament</div>
                    <div className="text-xl font-bold text-foreground">{pkg.singlePrice}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">5-Tournament Series</div>
                    <div className={`text-2xl font-bold ${pkg.color === 'accent' ? 'text-accent' : 'text-primary'}`}>
                      {pkg.seriesPrice}
                    </div>
                  </div>
                </div>
                <div className={`text-sm font-semibold ${
                  pkg.exclusive ? 'text-accent' : pkg.popular ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {pkg.savings}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComboPackages;
