import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, LineChart, Building2, GraduationCap, Stethoscope, Bot } from "lucide-react";
import globalNetworkImage from "@/assets/global-network.png";

const TargetUsers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const users = [
    {
      icon: Brain,
      title: "AI Engineers",
      description: "Machine learning specialists building intelligent systems",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: LineChart,
      title: "Data Scientists",
      description: "Experts transforming data into actionable insights",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: Bot,
      title: "ML Researchers",
      description: "Pioneers pushing the boundaries of AI capabilities",
      gradient: "from-indigo-500 to-blue-600"
    },
    {
      icon: Building2,
      title: "Tech Companies",
      description: "Organizations seeking top AI talent worldwide",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      icon: Stethoscope,
      title: "Industry Specialists",
      description: "AI professionals in finance, medicine, and robotics",
      gradient: "from-sky-500 to-blue-500"
    },
    {
      icon: GraduationCap,
      title: "Students",
      description: "Future AI professionals preparing for tomorrow",
      gradient: "from-blue-400 to-cyan-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <section id="users" className="py-28 md:py-36 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-secondary/30 to-background" />
      
      {/* Background image */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.08 } : { opacity: 0 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <img 
          src={globalNetworkImage} 
          alt="" 
          className="w-[800px] h-[800px] object-contain"
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm uppercase tracking-wider mb-6"
          >
            Who We Serve
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight"
          >
            Built for the <span className="text-gradient">AI Community</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            Whether you're an AI professional looking for opportunities or a company 
            seeking top talent, KoviraAI is built for you.
          </motion.p>
        </div>

        {/* User Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {users.map((user, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group relative p-8 rounded-3xl bg-card/80 backdrop-blur-sm border border-border overflow-hidden hover:border-accent/40 transition-all duration-300 hover:shadow-2xl"
            >
              {/* Animated gradient overlay */}
              <motion.div 
                className={`absolute inset-0 bg-gradient-to-br ${user.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500`}
              />
              
              {/* Animated border glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${user.gradient} blur-xl opacity-20`} />
              </div>
              
              <div className="relative z-10">
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${user.gradient} flex items-center justify-center mb-6 shadow-lg`}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: [0, -5, 5, 0]
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <user.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gradient transition-all">
                  {user.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {user.description}
                </p>
                
                {/* Hover arrow indicator */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute bottom-8 right-8 text-accent opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Ready to join the global AI talent network?
          </p>
          <motion.a
            href="#join"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            Get Started Today
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default TargetUsers;