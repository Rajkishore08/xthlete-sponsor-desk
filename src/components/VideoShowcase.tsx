import { motion } from "framer-motion";
import { Play, MapPin, Users, Trophy, MessageSquare } from "lucide-react";

const locations = [
  {
    name: "Pondicherry",
    videos: [
      { type: "Announcement", url: "https://www.instagram.com/reel/DRuiuNiE3q/" },
      { type: "Highlights", url: "https://www.instagram.com/reel/DQk8JDTD23j/" },
      { type: "Testimonials", url: "https://www.instagram.com/p/DTk7HNECFmH/" }
    ]
  },
  {
    name: "Hosur",
    videos: [
      { type: "Announcement", url: "https://www.instagram.com/reel/DRHrkMEk3v_/" },
      { type: "Highlights", url: "https://www.instagram.com/reel/DR19eu0E1Hd/" },
      { type: "Highlights 2", url: "https://www.instagram.com/reel/DSz8iScky5C/" },
      { type: "Testimonials", url: "https://www.instagram.com/p/DR4otidiNAZ/" }
    ]
  },
  {
    name: "Vellore",
    videos: [
      { type: "Announcement", url: "https://www.instagram.com/reel/DK5vQMtz4oy/" },
      { type: "Highlights", url: "https://www.instagram.com/reel/DLIKgM9TcUY/" },
      { type: "Testimonials", url: "https://www.instagram.com/p/DH5t8GmzsaW/" }
    ]
  },
  {
    name: "Tuticorin",
    videos: [
      { type: "Announcement", url: "https://www.instagram.com/reel/DQJ1XjNk0i-/" },
      { type: "Announcement 2", url: "https://www.instagram.com/reel/DOL66aKk3Nk/"},
      { type: "Highlights", url: "https://www.instagram.com/reel/DP1JdbFExWK/" },
      { type: "Testimonials", url: "https://www.instagram.com/p/DPWilIFE13W/" }
    ]
  }
];

const athletes = [
  { name: "Dhanvin", url: "https://www.instagram.com/reel/DL2MybUT1d5/" },
  { name: "Nitheesha", url: "https://www.instagram.com/reel/DLP3FtcS_uV/" },
  { name: "Kishore Shankar", url: "https://www.instagram.com/reel/DJ4LtusTAE2/" },
  { name: "Manikandan", url: "https://www.instagram.com/reel/DLwJ9kiTG2z/" },
  { name: "Jeeviga", url: "https://www.instagram.com/reel/DRpQ6M6E6Mh/" }
];

const VideoShowcase = () => {
  return (
    <section id="videos" className="py-24 bg-background">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">
            EVENT & <span className="text-gradient-primary">VISIBILITY</span> REELS
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sample videos from our recent tournaments showcasing event scale, 
            winner moments, audience engagement, and brand visibility.
          </p>
        </motion.div>

        {/* Athletes Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-primary" />
            <h3 className="font-display text-2xl text-foreground">XTHLETE PLAYERS</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {athletes.map((athlete, index) => (
              <motion.a
                key={athlete.name}
                href={athlete.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex items-center gap-2 bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 px-4 py-2 rounded-full transition-all duration-300"
              >
                <Play className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {athlete.name}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-elevated p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display text-xl text-foreground">{location.name}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {location.videos.map((video, i) => (
                  <a
                    key={i}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 bg-muted hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-all duration-300"
                  >
                    {video.type.includes("Testimonial") ? (
                      <MessageSquare className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                    ) : video.type.includes("Highlight") ? (
                      <Trophy className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                    )}
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                      {video.type}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Videos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-muted-foreground mb-4">More content samples:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://www.instagram.com/p/DMpsmmHTfUr/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 px-4 py-2 rounded-full transition-all duration-300"
            >
              <Play className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground group-hover:text-primary">Kids</span>
            </a>
            <a
              href="https://www.instagram.com/reel/DNBKxSnT62G/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 px-4 py-2 rounded-full transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground group-hover:text-primary">Platform Testimonial</span>
            </a>
            <a
              href="https://www.instagram.com/reel/DNa7ob7zbvM/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 px-4 py-2 rounded-full transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground group-hover:text-primary">T-shirts Testimonials</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoShowcase;
