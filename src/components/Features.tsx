import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  UserCircle, 
  LayoutDashboard, 
  Briefcase, 
  BookOpen, 
  Wand2, 
  Library, 
  CreditCard,
  ArrowRight,
  Rocket
} from "lucide-react";
import abstractShapes from "@/assets/abstract-shapes.png";

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: UserCircle,
      title: "Talent Profiles",
      description: "Create detailed profiles showcasing your AI expertise and experience",
      status: "Coming Soon"
    },
    {
      icon: LayoutDashboard,
      title: "Company Dashboards",
      description: "Intuitive dashboards for managing recruitment and team building",
      status: "Coming Soon"
    },
    {
      icon: Briefcase,
      title: "Job Posting System",
      description: "Post and discover AI-focused job opportunities globally",
      status: "Coming Soon"
    },
    {
      icon: BookOpen,
      title: "AI Training Portal",
      description: "Access courses and resources to enhance your AI skills",
      status: "Coming Soon"
    },
    {
      icon: Wand2,
      title: "Smart Matching",
      description: "AI-powered matching engine to connect talent with opportunities",
      status: "Coming Soon"
    },
    {
      icon: Library,
      title: "Resource Library",
      description: "Comprehensive library of AI tools, papers, and resources",
      status: "Coming Soon"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <section id="features" className="py-28 md:py-36 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 gradient-mesh opacity-50" />
      <motion.div 
        initial={{ opacity: 0, rotate: -10 }}
        animate={isInView ? { opacity: 0.1, rotate: 0 } : {}}
        transition={{ duration: 1 }}
        className="absolute -right-40 top-1/3 w-[500px] h-[500px]"
      >
        <img src={abstractShapes} alt="" className="w-full h-full object-contain" />
      </motion.div>
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-accent/10 to-cyan-500/10 border border-accent/20 mb-6"
          >
            <Rocket className="w-4 h-4 text-accent" />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">What's Next</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight"
          >
            Features <span className="text-gradient">Coming Soon</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            We're building a comprehensive platform to serve the global AI community. 
            Here's a preview of what's on our roadmap.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.2 }
              }}
              className="group relative p-8 rounded-3xl bg-card border border-border hover:border-accent/30 transition-all duration-300 overflow-hidden"
            >
              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 animate-shimmer" />
              </div>
              
              {/* Status badge */}
              <div className="absolute top-6 right-6">
                <motion.span 
                  className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-accent/10 to-cyan-500/10 text-accent border border-accent/20"
                  whileHover={{ scale: 1.05 }}
                >
                  {feature.status}
                </motion.span>
              </div>
              
              <div className="relative z-10">
                <motion.div 
                  className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-accent/20 group-hover:to-cyan-500/20 transition-all duration-300"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="w-7 h-7 text-foreground group-hover:text-accent transition-colors duration-300" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-16 relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 animated-gradient" />
          <div className="absolute inset-0 noise" />
          
          <div className="relative p-10 md:p-14 text-center">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-flex p-4 rounded-2xl bg-white/10 backdrop-blur-sm mb-6"
            >
              <CreditCard className="w-10 h-10 text-white" />
            </motion.div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Payment Integration
            </h3>
            <p className="text-white/70 max-w-lg mx-auto mb-8 text-lg">
              Secure payment gateway for courses, premium services, and more—coming in future versions.
            </p>
            <motion.a 
              href="#join" 
              whileHover={{ scale: 1.05, gap: "16px" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-primary font-semibold shadow-xl hover:shadow-2xl transition-shadow"
            >
              Get Early Access 
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;