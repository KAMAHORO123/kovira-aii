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
  ArrowRight
} from "lucide-react";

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

  return (
    <section id="features" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 gradient-mesh opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-accent font-semibold text-sm uppercase tracking-wider"
          >
            What's Next
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Features <span className="text-gradient">Coming Soon</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We're building a comprehensive platform to serve the global AI community. 
            Here's a preview of what's on our roadmap.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent">
                  {feature.status}
                </span>
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <feature.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional info card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 p-8 rounded-2xl gradient-hero text-center"
        >
          <CreditCard className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-primary-foreground mb-2">
            Payment Integration
          </h3>
          <p className="text-primary-foreground/70 max-w-md mx-auto mb-4">
            Secure payment gateway for courses, premium services, and more—coming in future versions.
          </p>
          <a 
            href="#join" 
            className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
          >
            Get Early Access <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
