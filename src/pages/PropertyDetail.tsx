import { useParams, Link } from "react-router-dom";
import { MapPin, Bed, Bath, Square, Calendar, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties } from "@/data/properties";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === Number(id));

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Link to="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/properties" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Properties
          </Link>

          {/* Property Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-hover animate-fade-in">
            <img 
              src={property.image} 
              alt={property.title}
              className="w-full h-[500px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Property Details */}
            <div className="lg:col-span-2 space-y-8 animate-slide-up">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-4xl md:text-5xl font-bold">{property.title}</h1>
                  <span className="px-4 py-2 bg-accent text-accent-foreground rounded-full font-semibold shadow-gold">
                    {property.type}
                  </span>
                </div>
                <div className="flex items-center text-muted-foreground text-lg mb-6">
                  <MapPin className="w-5 h-5 mr-2" />
                  {property.location}
                </div>
                <p className="text-4xl font-bold bg-luxury-gradient bg-clip-text text-transparent">
                  {property.price}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 p-6 bg-secondary rounded-xl">
                <div className="text-center">
                  <Bed className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{property.beds}</p>
                  <p className="text-muted-foreground">Bedrooms</p>
                </div>
                <div className="text-center">
                  <Bath className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{property.baths}</p>
                  <p className="text-muted-foreground">Bathrooms</p>
                </div>
                <div className="text-center">
                  <Square className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{property.sqft}</p>
                  <p className="text-muted-foreground">Area</p>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-elegant">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-elegant">
                <h2 className="text-2xl font-bold mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Modern Kitchen",
                    "Hardwood Floors",
                    "Central Air Conditioning",
                    "Private Parking",
                    "Security System",
                    "Swimming Pool",
                    "Fitness Center",
                    "Garden/Patio",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-card rounded-xl p-8 shadow-elegant sticky top-32">
                <h3 className="text-2xl font-bold mb-6">Schedule a Tour</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea 
                      className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                      placeholder="Any special requests..."
                    />
                  </div>
                  <Button className="w-full h-12 bg-gold-gradient hover:shadow-gold transition-all duration-300">
                    Request Tour
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
