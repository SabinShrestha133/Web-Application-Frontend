import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Shield, Star, Users, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function VehicleWashHomepage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Sabin Shrestha",
      role: "Business Owner",
      content: "Outstanding service! My car looks brand new every time. The online booking system is incredibly convenient.",
      rating: 5
    },
    {
      name: "Subhayu Jung Thapa",
      role: "Daily Commuter",
      content: "Fast, reliable, and professional. I've been a regular customer for over a year now.",
      rating: 5
    },
    {
      name: "Rojan Mainali",
      role: "Fleet Manager",
      content: "Perfect for our company vehicles. Great pricing and they always deliver on time.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-base-100" data-theme="business">
      {/* Hero Section */}
      <section className="hero min-h-screen relative overflow-hidden">
        <div className="hero-content text-center max-w-6xl">
          <div className="max-w-4xl animate-fade-in">
            <h1 className="text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Premium Vehicle Care
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-base-content/80 leading-relaxed">
              Professional car wash and detailing services with convenient online booking. 
              Experience the difference quality makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                className="btn btn-primary btn-lg px-8 py-4 text-lg hover:scale-105 transition-transform"
                onClick={() => navigate('/login')}
              >
                <Calendar className="w-6 h-6 mr-2" />
                Schedule Appointment
              </button>
              {/* Removed View Services Button */}
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="stat bg-base-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="stat-figure text-primary">
                  <Users className="w-12 h-12" />
                </div>
                <div className="stat-value text-primary">5,000+</div>
                <div className="stat-desc text-lg">Happy Customers</div>
              </div>
              <div className="stat bg-base-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="stat-figure text-primary">
                  <Star className="w-12 h-12" />
                </div>
                <div className="stat-value text-primary">4.9/5</div>
                <div className="stat-desc text-lg">Average Rating</div>
              </div>
              <div className="stat bg-base-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="stat-figure text-primary">
                  <Clock className="w-12 h-12" />
                </div>
                <div className="stat-value text-primary">15min</div>
                <div className="stat-desc text-lg">Express Service</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-32 right-16 w-16 h-16 bg-secondary/10 rounded-full animate-bounce delay-2000"></div>
        <div className="absolute top-1/2 left-20 w-8 h-8 bg-accent/20 rounded-full animate-pulse"></div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-base-content">Our Work</h2>
            <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
              See the transformation. Professional results that speak for themselves.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Image 1 - Car Wash */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Car Wash" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Zap className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Express Wash</p>
                  <p className="text-sm opacity-80">Before & After</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Quick & Efficient</p>
                  <p className="text-sm opacity-90">15-minute transformation</p>
                </div>
              </div>
            </div>

            {/* Image 2 - Interior Cleaning */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Interior Cleaning" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Shield className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Premium Detail</p>
                  <p className="text-sm opacity-80">Interior Clean</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Deep Clean</p>
                  <p className="text-sm opacity-90">Complete interior detail</p>
                </div>
              </div>
            </div>

            {/* Image 3 - Ceramic Coating */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Ceramic Coating" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Luxury Package</p>
                  <p className="text-sm opacity-80">Ceramic Coating</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Premium Finish</p>
                  <p className="text-sm opacity-90">Long-lasting protection</p>
                </div>
              </div>
            </div>

            {/* Image 4 - Team at Work */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Car Wash Business" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Team at Work</p>
                  <p className="text-sm opacity-80">Professional Service</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Expert Care</p>
                  <p className="text-sm opacity-90">Trained professionals</p>
                </div>
              </div>
            </div>

            {/* Image 5 - Bike Washing */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Bike Washing Services" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Clock className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Bike Washing</p>
                  <p className="text-sm opacity-80">Two Wheeler Care</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Motorcycle Care</p>
                  <p className="text-sm opacity-90">Specialized service</p>
                </div>
              </div>
            </div>

            {/* Image 6 - Car Care Tips */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                {/* Replace this div with: <img src="YOUR_DIRECT_IMAGE_URL" alt="Car Cleaning Tips" className="w-full h-full object-cover" /> */}
                <div className="text-white text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold">Final Results</p>
                  <p className="text-sm opacity-80">Showroom Ready</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Perfect Finish</p>
                  <p className="text-sm opacity-90">Customer satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-5xl font-bold mb-8 text-base-content">Why Choose CleanGAadi?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Premium Products</h3>
                    <p className="text-base-content/70">We use only the highest quality, eco-friendly cleaning products that are safe for your vehicle and the environment.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
                    <p className="text-base-content/70">Our trained professionals have years of experience and attention to detail that shows in every service.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Convenient Scheduling</h3>
                    <p className="text-base-content/70">Book online 24/7 and choose from flexible time slots that work with your busy schedule.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-base-100 rounded-2xl p-8 shadow-xl">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-4">10+</div>
                    <p className="text-xl font-semibold mb-2">Years of Excellence</p>
                    <p className="text-base-content/70">Serving the community with reliable, professional vehicle care services.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-base-content">What Our Customers Say</h2>
            <p className="text-xl text-base-content/70">Don't just take our word for it</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body p-12 text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                  ))}
                </div>
                <blockquote className="text-2xl font-medium mb-8 text-base-content leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                <div>
                  <p className="font-semibold text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-base-content/70">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-primary' : 'bg-base-300'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Book your appointment today and experience the difference professional vehicle care makes
          </p>
          <button
            className="btn btn-lg bg-white text-primary hover:bg-base-100 border-none px-12 py-4 text-lg hover:scale-105 transition-transform"
            onClick={() => navigate('/login')}
          >
            <Calendar className="w-6 h-6 mr-2" />
            Book Your Appointment
          </button>
        </div>
      </section>
    </div>
  );
}
