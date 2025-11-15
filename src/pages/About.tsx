import { Award, TrendingUp, Users, Heart, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Zavello Real Estate</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're committed to helping you find not just a property, but a place to call home
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-20 animate-slide-up">
            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-elegant">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 2010, Zavello Real Estate has grown from a small boutique agency to one of the most trusted names in luxury real estate. Our journey began with a simple vision: to redefine the property buying and selling experience through exceptional service and unwavering dedication.
                </p>
                <p>
                  Over the years, we've helped more than 1,200 families find their dream homes and assisted countless investors in building their real estate portfolios. Our success is built on a foundation of integrity, market expertise, and a genuine passion for what we do.
                </p>
                <p>
                  Today, we continue to set the standard for excellence in real estate, combining cutting-edge technology with personalized service to deliver results that exceed expectations.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Integrity",
                  description: "Honest, transparent, and ethical in every transaction"
                },
                {
                  icon: Users,
                  title: "Client-Focused",
                  description: "Your needs and goals drive everything we do"
                },
                {
                  icon: Award,
                  title: "Excellence",
                  description: "Delivering superior service and results"
                },
                {
                  icon: TrendingUp,
                  title: "Innovation",
                  description: "Embracing technology to enhance your experience"
                },
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="w-20 h-20 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* What Sets Us Apart */}
          <div className="bg-secondary rounded-2xl p-8 md:p-12 mb-20 animate-slide-up">
            <h2 className="text-4xl font-bold mb-8 text-center">What Sets Us Apart</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "15+ years of proven track record in luxury real estate",
                "Exclusive access to off-market properties",
                "In-depth local market knowledge and expertise",
                "Personalized service tailored to your unique needs",
                "Advanced marketing strategies for sellers",
                "Network of trusted industry professionals",
                "Comprehensive property management services",
                "24/7 availability for our clients",
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="bg-luxury-gradient rounded-2xl p-12 shadow-hover">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                To provide an unparalleled real estate experience by combining market expertise, innovative technology, and personalized service, while maintaining the highest standards of integrity and professionalism in every transaction.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
