import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Zap, Users, Globe } from "lucide-react";

const JoinSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    { icon: Zap, text: "Early access to all features" },
    { icon: Users, text: "Join exclusive AI community" },
    { icon: Globe, text: "Global networking opportunities" },
  ];

  return (
    <section id="join" className="py-28 md:py-36 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient opacity-[0.03]" />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      
      {/* Decorative elements */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]"
      />
      <motion.div
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[120px]"
      />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4 text-accent" />
                </motion.div>
                <span className="text-accent text-sm font-semibold">Join the Waitlist</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
              >
                Be Part of the{" "}
                <span className="text-gradient">AI Revolution</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                Join KoviraAI today and be among the first to access our platform 
                when it launches. Fill out the form to get started on your AI journey.
              </motion.p>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-4"
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-cyan-500/20 flex items-center justify-center">
                      <benefit.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-foreground font-medium">{benefit.text}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="mt-10 pt-8 border-t border-border"
              >
                <p className="text-sm text-muted-foreground">
                  🔒 Your information is secure and will never be shared
                </p>
              </motion.div>
            </div>

            {/* Right - Google Form */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent via-cyan-500 to-accent rounded-[2rem] opacity-20 blur-xl" />
              <div className="absolute -inset-[1px] bg-gradient-to-r from-accent via-cyan-500 to-accent rounded-[2rem] animate-border-flow" />
              
              <div className="relative rounded-[1.9rem] overflow-hidden bg-card border-0 shadow-2xl">
                {/* Form Header */}
                <div className="bg-gradient-to-r from-primary to-primary/90 p-6 text-center">
                  <h3 className="text-xl font-bold text-white">Join KoviraAI</h3>
                  <p className="text-white/70 text-sm mt-1">Fill out the form below</p>
                </div>
                
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLSdQs8z0-M7s6yDgH8jD5yjKxe7nxu0GqX_dpmGsD9kZn8HZ2w/viewform?embedded=true"
                  width="100%"
                  height="700"
                  className="border-0 bg-white"
                  title="Join KoviraAI Waitlist"
                  loading="lazy"
                >
                  Loading…
                </iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;