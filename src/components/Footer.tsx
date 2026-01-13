import { motion } from "framer-motion";
import { Mail, Linkedin, Twitter, Github, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "About", href: "#about" },
        { name: "For Who", href: "#users" },
        { name: "Features", href: "#features" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "Join Us", href: "#join" },
        { name: "Contact", href: "#contact" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy", href: "#" },
        { name: "Terms", href: "#" },
      ]
    }
  ];

  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* Gradient top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      
      <div className="bg-primary text-primary-foreground">
        {/* Main footer content */}
        <div className="container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <motion.a 
                href="#"
                className="inline-flex items-center gap-3 mb-8 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-2xl gradient-accent flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                  <span className="text-accent-foreground font-bold text-2xl">K</span>
                </div>
                <span className="font-bold text-3xl tracking-tight">KoviraAI</span>
              </motion.a>
              
              <p className="text-primary-foreground/70 mb-8 max-w-sm leading-relaxed text-lg">
                Connecting the world's top AI talent with innovative companies. 
                Building the future of AI workforce, one connection at a time.
              </p>
              
              {/* Contact email */}
              <motion.a 
                href="mailto:kovira.aai@gmail.com"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-3 text-accent hover:text-accent/80 transition-colors font-medium text-lg mb-8 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                kovira.aai@gmail.com
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>

              {/* Social links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center hover:bg-accent/30 hover:shadow-lg transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {footerLinks.map((column, index) => (
              <div key={index}>
                <h4 className="font-bold mb-6 text-lg text-primary-foreground">
                  {column.title}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 4 }}
                        className="text-primary-foreground/60 hover:text-accent transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/10">
          <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/40 text-sm">
              © {currentYear} KoviraAI. All rights reserved.
            </p>
            <motion.p 
              className="text-primary-foreground/40 text-sm flex items-center gap-2"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Built for the future of AI talent
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;