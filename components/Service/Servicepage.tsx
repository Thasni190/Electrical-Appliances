import React from 'react';
import { 
  Truck, 
  Shield, 
  Phone, 
  RefreshCw, 
  Wrench, 
  Clock,
  CheckCircle,
  Headphones,
  Package,
  Settings
} from 'lucide-react';

function ServicePage() {
  const services = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast & Free Delivery",
      description: "Free delivery on all orders over $299. Same-day delivery available in select cities.",
      features: ["Free shipping over $299", "1-2 day delivery", "Real-time tracking"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Extended Warranty",
      description: "Get up to 3 years extended warranty on all electronics for complete peace of mind.",
      features: ["Up to 3 years coverage", "Accidental damage protection", "Priority service"]
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Easy Returns",
      description: "30-day hassle-free returns on all products. We make returns simple and convenient.",
      features: ["30-day return window", "Free return shipping", "Instant refunds"]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Installation Services",
      description: "Professional installation for appliances like washing machines and treadmills.",
      features: ["Certified technicians", "Same-week scheduling", "Safety checks included"]
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your queries and technical assistance.",
      features: ["Phone, chat & email", "Technical support", "Multilingual support"]
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Express Repair",
      description: "Quick repair services with genuine parts for all your electronic devices.",
      features: ["48-hour turnaround", "Original parts", "90-day service warranty"]
    }
  ];

  const productCategories = [
    {
      name: "Mobile Phones",
      services: ["Screen replacement", "Battery replacement", "Water damage repair", "Software issues"]
    },
    {
      name: "Washing Machines",
      services: ["Installation", "Drum repair", "Motor servicing", "Drain pump replacement"]
    },
    {
      name: "Treadmills",
      services: ["Assembly", "Belt replacement", "Motor repair", "Calibration"]
    },
    {
      name: "Training Machines",
      services: ["Setup assistance", "Component repair", "Electronic calibration", "Maintenance"]
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Schedule Service",
      description: "Book online or call our support team"
    },
    {
      number: "02",
      title: "Diagnosis",
      description: "Our expert technicians assess the issue"
    },
    {
      number: "03",
      title: "Service/Repair",
      description: "Professional service with genuine parts"
    },
    {
      number: "04",
      title: "Quality Check",
      description: "Thorough testing before delivery"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
     
      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Service Promise
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Were committed to providing exceptional service for all your electronic needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* Service Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              How Our Service Works
            </h2>
            <p className="text-gray-600 text-lg">
              Simple, transparent, and efficient service process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white relative z-10">
                  <div className="text-5xl font-bold mb-4 opacity-20">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-4">
                    {step.title}
                  </h3>
                  <p className="text-blue-100">
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform translate-x-full -translate-y-1/2 z-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

 

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "How long does a typical repair take?",
                a: "Most repairs are completed within 2-3 business days. Express services are available for urgent cases."
              },
              {
                q: "Do you use genuine parts for repairs?",
                a: "Yes, we only use manufacturer-approved genuine parts for all our repair services."
              },
              {
                q: "Is there a warranty on your services?",
                a: "All our services come with a 90-day warranty. Extended warranties are available for purchase."
              },
              {
                q: "Do you offer on-site services?",
                a: "Yes, for large appliances like washing machines and treadmills, we offer convenient on-site service."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-600">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicePage;