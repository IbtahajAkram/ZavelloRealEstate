import { Link } from "react-router-dom";
import { Search, TrendingUp, Award, Users, CheckCircle2, ArrowRight, Building2, Home as HomeIcon, Key } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import TeamSection from "@/components/TeamSection";
import Newsletter from "@/components/Newsletter";
import ParallaxSection from "@/components/ParallaxSection";
import { properties } from "@/data/properties";
import heroImage from "@/assets/hero-bg.jpg";
import { useRef } from "react";

const Index = () => {
  const featuredProperties = properties.filter(p => p.featured);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with Parallax */}
      <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 bg-cover bg-center"
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-hero-overlay" />
        
        <motion.div 
          style={{ opacity }}
          className="relative z-10 container mx-auto px-4 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6"
          >
            Find Your Dream Home
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto"
          >
            Discover luxury properties in the most desirable locations
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-4xl mx-auto bg-background rounded-2xl p-4 shadow-hover"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input placeholder="Location" className="h-12" />
              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1m">$0 - $1M</SelectItem>
                  <SelectItem value="1m-3m">$1M - $3M</SelectItem>
                  <SelectItem value="3m+">$3M+</SelectItem>
                </SelectContent>
              </Select>
              <Button className="h-12 bg-gold-gradient hover:shadow-gold transition-all duration-300">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, number: "500+", label: "Properties Listed" },
              { icon: Users, number: "1,200+", label: "Happy Clients" },
              { icon: Award, number: "15+", label: "Years Experience" },
              { icon: TrendingUp, number: "98%", label: "Success Rate" },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-gold"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-primary mb-2"
                  >
                    {stat.number}
                  </motion.h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Properties</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked selection of our finest luxury properties
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <PropertyCard {...property} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/properties">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                View All Properties
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Parallax Section */}
      <ParallaxSection />

      {/* Why Choose Us */}
      <section className="py-20 bg-luxury-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Why Choose Zavello Real Estate</h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Your trusted partner in finding the perfect property
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: HomeIcon,
                title: "Premium Properties",
                description: "Curated selection of luxury properties in prime locations"
              },
              {
                icon: Users,
                title: "Expert Guidance",
                description: "Professional agents with deep market knowledge"
              },
              {
                icon: Key,
                title: "Seamless Process",
                description: "From search to closing, we handle everything"
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="bg-background/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-background/20 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold"
                  >
                    <Icon className="w-8 h-8 text-accent-foreground" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-primary-foreground mb-4">{feature.title}</h3>
                  <p className="text-primary-foreground/80">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive real estate solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Property Buying & Selling",
              "Investment Consultation",
              "Property Management",
              "Market Analysis & Valuation",
              "Legal Assistance",
              "Relocation Services",
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center space-x-4 p-6 bg-card rounded-xl hover:shadow-elegant transition-all duration-300"
              >
                <CheckCircle2 className="w-8 h-8 text-accent flex-shrink-0" />
                <span className="text-lg font-semibold">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Team Section */}
      <TeamSection />

      {/* Newsletter */}
      <Newsletter />

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Find Your Dream Property?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let our expert team help you discover the perfect home or investment opportunity
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Browse Properties
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="hover:bg-background">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
