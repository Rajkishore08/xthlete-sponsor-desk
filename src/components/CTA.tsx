import { motion } from "framer-motion";
import { ArrowRight, Mail, Globe, Instagram } from "lucide-react";
import xthleteLogo from "@/assets/xthlete-logo.png";

const CTA = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <img
            src={xthleteLogo}
            alt="Xthlete"
            className="h-12 mx-auto mb-8 opacity-60"
          />

          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-6">
            LET'S BUILD A <span className="text-gradient-primary">LONG-TERM</span>
            <br />
            SPORTS PARTNERSHIP
          </h2>

          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            If you're exploring sports marketing or evaluating long-term community 
            partnerships, our team will help you identify the right combination 
            based on your goals and budget.
          </p>

          <div className="bg-accent/10 border border-accent/30 rounded-xl p-4 mb-10 inline-block">
            <p className="text-accent font-medium">
              ⚡ Availability is limited per tournament and per category
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="https://xthlete.in/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-semibold px-8 py-4 rounded-full text-lg shadow-glow hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://xthlete.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-semibold px-8 py-4 rounded-full text-lg border border-border hover:border-primary/50 transition-all duration-300 hover:bg-secondary/80"
            >
              <Globe className="w-5 h-5" />
              Visit Website
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://instagram.com/xthlete"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </a>
            <a
              href="mailto:partnerships@xthlete.in"
              className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Mail className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-8 border-t border-border/20"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} Xthlete. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm text-center md:text-right">
              Developed by Raj Kishore -{" "}
              <a 
                href="https://tsinnovations.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                Techno Spirits Innovations
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
