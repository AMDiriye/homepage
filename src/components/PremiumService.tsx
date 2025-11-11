import { MessageCircle, Clock, Globe, Heart, Check } from "lucide-react";

const languages = [
  { name: "English", flag: "🇬🇧" },
  { name: "Hindi", flag: "🇮🇳" },
  { name: "Yoruba", flag: "🇳🇬" },
  { name: "Igbo", flag: "🇳🇬" },
  { name: "Urdu", flag: "🇵🇰" },
  { name: "Polish", flag: "🇵🇱" },
  { name: "Bengali", flag: "🇧🇩" },
  { name: "Tamil", flag: "🇮🇳" },
];

const serviceFeatures = [
  {
    icon: MessageCircle,
    title: "Real Humans, Fast Response",
    description: "Average response time under 5 minutes. Easy escalation when you need more help.",
    badge: "< 5 min response",
  },
  {
    icon: Clock,
    title: "Weekend and Festival Coverage",
    description: "We're here during Diwali, Eid, Christmas—when you need us most. No waiting until Monday.",
    badge: "24/7 Support",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Speak to us in your language. Our team understands your journey and your community.",
    badge: "8+ Languages",
  },
  {
    icon: Heart,
    title: "Service That Treats You Like Family",
    description: "The level of care typically reserved for high-net-worth clients—now for everyone.",
    badge: "Premium Tier",
  },
];

const teamMembers = [
  {
    name: "Sarah K.",
    role: "Customer Success Lead",
    languages: "English, Yoruba, Igbo",
    image: "https://images.unsplash.com/photo-1687422808311-a776f467a468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYxNjgzOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Raj M.",
    role: "Relationship Manager",
    languages: "English, Hindi, Tamil",
    image: "https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3V0aCUyMGFzaWFuJTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY4Mzk0OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Lisa W.",
    role: "Support Specialist",
    languages: "English, Polish, Bengali",
    image: "https://images.unsplash.com/photo-1553775282-20af80779df7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjByZXByZXNlbnRhdGl2ZSUyMGhlYWRzZXR8ZW58MXx8fHwxNzYxNjgzOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function PremiumService() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full">
            <span className="text-xs text-blue-700">Serving pillar: Human help that solves problems</span>
          </div>
          <h2 className="mb-6 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            <span className="text-gray-900">Premium support in your language—</span>
            <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              service once reserved for the wealthy
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Dedicated relationship management with fast response SLAs, multilingual teams, and accessibility standards baked in.
          </p>
        </div>

        {/* Meet Your Support Team */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl text-gray-900 mb-3">Meet your support team</h3>
            <p className="text-gray-600">Real people ready to help—in your language</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative bg-white border border-gray-200 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-300"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg text-gray-900 mb-1">{member.name}</h4>
                  <p className="text-sm text-blue-600 mb-3">{member.role}</p>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <p className="text-xs text-gray-600">{member.languages}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-16">
          {serviceFeatures.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-8 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/5"
            >
              {/* Badge */}
              <div className="absolute top-8 right-8">
                <div className="px-3 py-1 bg-blue-50 border border-blue-200 rounded-full">
                  <span className="text-xs text-blue-700">{feature.badge}</span>
                </div>
              </div>

              {/* Icon */}
              <div className="mb-5 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/20">
                <feature.icon className="h-7 w-7 text-white" strokeWidth={2} />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Languages Section */}
        <div className="max-w-5xl mx-auto">
          <div className="p-8 md:p-12 bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200/50 rounded-3xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl text-gray-900 mb-3">
                We speak your language
              </h3>
              <p className="text-gray-600">
                Get help in the language you're most comfortable with—from real people who understand your journey.
              </p>
            </div>

            {/* Language Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languages.map((language) => (
                <div
                  key={language.name}
                  className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm border border-blue-200/30 rounded-xl hover:shadow-md hover:shadow-blue-500/10 transition-all duration-300"
                >
                  <span className="text-2xl">{language.flag}</span>
                  <span className="text-sm text-gray-900">{language.name}</span>
                </div>
              ))}
            </div>

            {/* SLA Promise */}
            <div className="mt-8 pt-8 border-t border-blue-200/50 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Our Service Promise</p>
                  <p className="text-xs text-gray-600">Fast, helpful, human support—every time</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="text-center">
                  <p className="text-2xl text-blue-600 font-bold">&lt;5min</p>
                  <p className="text-xs">Response time</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl text-blue-600 font-bold">24/7</p>
                  <p className="text-xs">Availability</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl text-blue-600 font-bold">8+</p>
                  <p className="text-xs">Languages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
