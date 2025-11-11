import { Heart, Globe, Shield, Users, TrendingUp, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  const brandPillars = [
    {
      icon: Shield,
      title: "Clarity",
      description: "Transparent pricing with no hidden fees. You'll always know exactly what you're paying and what your loved ones receive."
    },
    {
      icon: Award,
      title: "Trust",
      description: "FCA-regulated and built with enterprise-grade security. Your money and data are protected at every step."
    },
    {
      icon: Heart,
      title: "Serving",
      description: "Dedicated relationship managers and multilingual support, because your success is our mission."
    },
    {
      icon: Globe,
      title: "Bridge-building",
      description: "Connecting you to your roots while helping you build a future across borders."
    },
    {
      icon: TrendingUp,
      title: "Empowering",
      description: "More than transfers—we help you grow wealth through gold investing while supporting your family."
    }
  ];

  const differentiators = [
    {
      title: "Gold Investing",
      description: "Build wealth by investing in physical gold with transparent pricing and real-time tracking."
    },
    {
      title: "Relationship Management",
      description: "Your dedicated relationship manager understands your journey and is here to help you succeed."
    },
    {
      title: "Instant Refund Guarantee",
      description: "If something goes wrong on our end, we refund you instantly. No waiting, no hassle."
    },
    {
      title: "Corridor-Based Pricing",
      description: "Fair, transparent rates tailored to each corridor—always displayed upfront before you send."
    },
    {
      title: "Multilingual Support",
      description: "Get help in your language, from people who understand your culture and needs."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#27D163]/10 via-white to-[#EAC86A]/10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">


          </div>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="py-20 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#101418] mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Five core pillars guide everything we do at Odola
            </p>
          </div>

          <div className="grid md:grid-cols-6 gap-8 max-w-6xl mx-auto">
            {brandPillars.map((pillar, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-2xl shadow-sm ${
                  index < 3 ? 'md:col-span-2' : index === 3 ? 'md:col-span-2 md:col-start-2' : 'md:col-span-2'
                }`}
              >
                <div className="w-14 h-14 bg-[#27D163]/10 rounded-xl flex items-center justify-center mb-6">
                  <pillar.icon className="w-7 h-7 text-[#27D163]" />
                </div>
                <h3 className="text-[#101418] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-gray-700">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#101418] mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              We've designed Odola specifically for established migrants who want more from their financial platform
            </p>
          </div>

          <div className="grid md:grid-cols-6 gap-8 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className={`relative ${
                  index < 3 ? 'md:col-span-2' : index === 3 ? 'md:col-span-2 md:col-start-2' : 'md:col-span-2'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#27D163]/20 to-[#EAC86A]/20 rounded-2xl" />
                <div className="relative bg-white border border-gray-100 p-8 rounded-2xl h-full">
                  <h3 className="text-[#101418] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-700">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-[#27D163] to-[#1FBA54] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-white mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              To empower established migrants with world-class financial tools that honor their dual commitment—building prosperity in the UK while supporting loved ones across borders. We're here to make your journey easier, your transfers faster, and your wealth-building simpler.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-2">10+</div>
                <p className="text-white/90">Countries served</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-2">£0</div>
                <p className="text-white/90">Monthly fees</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-2">7 Days</div>
                <p className="text-white/90">A week support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory & Security */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Shield className="w-16 h-16 text-[#27D163] mx-auto mb-6" />
              <h2 className="text-[#101418] mb-4">
                Regulated and Secure
              </h2>
              <p className="text-xl text-gray-700">
                Your trust is our most valuable asset
              </p>
            </div>

            <div className="bg-[#F5F5F0] rounded-2xl p-8 md:p-12">
              <div className="space-y-6 text-gray-700">
                <p>
                  Odola uses FCA regulated partners, ensuring we meet the highest standards of financial services in the UK. Our systems use 2FA and bank-level data encryption to keep your information secure.
                </p>
                <p>
                  We believe in building lasting relationships based on transparency and trust. That's why we display all fees upfront, protect your data with enterprise-grade security, and stand behind every transaction with our Instant Refund Guarantee.
                </p>
                <p>
                  When you choose Odola, you're choosing a partner committed to your financial wellbeing across borders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
