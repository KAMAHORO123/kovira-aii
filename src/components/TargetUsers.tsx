import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, LineChart, Building2, GraduationCap, Stethoscope, Bot } from "lucide-react";

const TargetUsers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const users = [
    {
      icon: Brain,
      title: "AI Engineers",
      description: "Machine learning specialists building intelligent systems",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: LineChart,
      title: "Data Scientists",
      description: "Experts transforming data into actionable insights",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Bot,
      title: "ML Researchers",
      description: "Pioneers pushing the boundaries of AI capabilities",
      color: "from-indigo-500 to-blue-600"
    },
    {
      icon: Building2,
      title: "Tech Companies",
      description: "Organizations seeking top AI talent worldwide",
      color: "from-blue-600 to-indigo-600"
    },
    {
      icon: Stethoscope,
      title: "Industry Specialists",
      description: "AI professionals in finance, medicine, and robotics",
      color: "from-sky-500 to-blue-500"
    },
    {
      icon: GraduationCap,
      title: "Students",
      description: "Future AI professionals preparing for tomorrow",
      color: "from-blue-400 to-cyan-500"
    }
  ];

  return (
    <section id="users" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-accent font-semibold text-sm uppercase tracking-wider"
          >
            Who We Serve
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6"
          >
            Built for the <span className="text-gradient">AI Community</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Whether you're an AI professional looking for opportunities or a company 
            seeking top talent, KoviraAI is built for you.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-card border border-border overflow-hidden hover:border-accent/30 transition-all duration-300 hover:shadow-xl"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${user.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${user.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <user.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {user.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {user.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetUsers;
