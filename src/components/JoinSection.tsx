import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Zap, Users, Globe, ArrowRight, ExternalLink } from "lucide-react";

const JoinSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    { icon: Zap, text: "Early access to all features" },
    { icon: Users, text: "Join exclusive AI community" },
    { icon: Globe, text: "Global networking opportunities" },
  ];

  const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSef4-KqGRDwwOdSP4eh1Zr8q5vDrBB8MgHzpi2LNhiyP2wWOg/viewform";

  return (
    <section id="join" className="py-24 md:py-32 relative overflow-hidden">
      {/* Minimal background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
      
      {/* Subtle decorative elements */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.08, 0.05]
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-1/4 -left-40 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ 
          scale: [1.1, 1, 1.1],
          opacity: [0.05, 0.07, 0.05]
        }}
        transition={{ duration: 14, repeat: Infinity }}
        className="absolute bottom-1/4 -right-40 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px]"
      />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/10 mb-8"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4 text-accent" />
                </motion.div>
                <span className="text-accent text-sm font-medium">Join the Waitlist</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight tracking-tight"
              >
                Be Part of the{" "}
                <span className="text-gradient">AI Revolution</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
              >
                Join Kovira AI, a next generation platform connecting top professionals, students, and experts with companies seeking AI and advanced tech talent. Fill in your details below to be considered for early opportunities with Kovira's partner companies projects shaping the future of artificial intelligence.
              </motion.p>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-5 mb-10"
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent/10 to-cyan-500/10 flex items-center justify-center border border-accent/10">
                      <benefit.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-foreground font-medium text-base">{benefit.text}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="pt-6 border-t border-border/50"
              >
                <p className="text-sm text-muted-foreground">
                  🔒 Your information is secure and will never be shared
                </p>
              </motion.div>
            </div>

            {/* Right - Form Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative group"
            >
              {/* Subtle glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-accent/5 via-cyan-500/5 to-accent/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 shadow-xl">
                {/* Form Preview Image Container */}
                <div className="relative bg-gradient-to-br from-secondary/20 to-background p-10 md:p-14">
                  {/* Form Preview Placeholder */}
                  <div className="space-y-6">
                    {/* Form Header */}
                    <div className="text-center mb-8">
                      <div className="h-10 bg-gradient-to-r from-accent/15 to-cyan-500/15 rounded-xl w-3/4 mx-auto mb-4"></div>
                      <div className="h-6 bg-muted/50 rounded-lg w-1/2 mx-auto"></div>
                    </div>
                    
                    {/* Form Fields */}
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <div className="h-3 bg-muted/40 rounded w-1/4"></div>
                        <div className="h-12 bg-card border border-border/50 rounded-xl"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted/40 rounded w-1/3"></div>
                        <div className="h-12 bg-card border border-border/50 rounded-xl"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted/40 rounded w-1/4"></div>
                        <div className="h-20 bg-card border border-border/50 rounded-xl"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted/40 rounded w-1/3"></div>
                        <div className="h-12 bg-card border border-border/50 rounded-xl"></div>
                      </div>
                    </div>
                    
                    {/* Join Now Button - Positioned on top of form */}
                    <div className="pt-4">
                      <motion.a
                        href={formUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-accent to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group/btn"
                      >
                        <span>Join Now</span>
                        <motion.div
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                        <ExternalLink className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;