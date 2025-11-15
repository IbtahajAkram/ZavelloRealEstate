import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Award, Heart } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Prime Locations",
    description: "Properties in the most sought-after neighborhoods"
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized excellence in real estate services"
  },
  {
    icon: Heart,
    title: "Client First",
    description: "Your satisfaction is our top priority"
  }
];

const ParallaxSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Delivering unmatched quality in luxury real estate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="bg-card rounded-2xl p-8 text-center shadow-elegant hover:shadow-gold transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold"
                >
                  <Icon className="w-10 h-10 text-primary" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;