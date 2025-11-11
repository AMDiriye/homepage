import { Shield, MessageCircle, CreditCard, Sparkles, Globe, Coins } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Transparent Transfers",
    description: "See exactly what you pay, what arrives, when it gets there. Corridor-based pricing with live ETAs and instant refund guarantee.",
    gradient: "from-emerald-500 to-teal-500",
    pillar: "Clarity",
  },
  {
    icon: Sparkles,
    title: "Instant Refund Guarantee",
    description: "If your transfer can't be delivered, instant refund—no waiting, no hassle. Your money stays in your control.",
    gradient: "from-blue-500 to-cyan-500",
    pillar: "Trust",
  },
  {
    icon: MessageCircle,
    title: "Premium Support in Your Language",
    description: "English, Hindi, Yoruba, Igbo—real humans, fast response. Weekend and festival coverage when you need us most.",
    gradient: "from-purple-500 to-pink-500",
    pillar: "Serving",
  },
  {
    icon: Coins,
    title: "Gold Savings",
    description: "Build wealth as you send—automatic gold investing from £1. Cultural tradition meets modern wealth-building.",
    gradient: "from-amber-500 to-yellow-500",
    pillar: "Empowering",
  },
  {
    icon: Globe,
    title: "Built for Your Corridors",
    description: "Optimised for UK→Nigeria, India, Pakistan, Ghana flows. Local ID tips and community partnerships.",
    gradient: "from-indigo-500 to-blue-500",
    pillar: "Bridge-building",
  },
  {
    icon: CreditCard,
    title: "Account and Premium Visa Card",
    description: "Current account, debit card, and instant payments at your fingertips. Bank-level security, fintech speed.",
    gradient: "from-gray-600 to-gray-800",
    pillar: "Foundation",
  },
];

export function Features() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-gradient-to-r from-emerald-50 to-emerald-100/50 border border-emerald-200/50 rounded-full">
            <span className="text-xs text-emerald-700">
              Diaspora-first access, empowering tools
            </span>
          </div>
          <h2 className="mb-6 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            <span className="text-gray-900">Everything you need to </span>
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              manage, move, and grow money with confidence
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Built around diaspora realities—not generic financial services. Supporting your family today while securing your future.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-8 bg-white/80 backdrop-blur-sm hover:bg-white border border-gray-200/60 hover:border-gray-300/60 rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/5"
            >
              {/* Pillar badge */}
              <div className="absolute top-6 right-6">
                <div className="px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-full">
                  <span className="text-[10px] text-gray-600">{feature.pillar}</span>
                </div>
              </div>
              
              {/* Gradient accent on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03] rounded-3xl transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {/* Icon with gradient background */}
                <div className={`mb-5 w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gray-900/10`}>
                  <feature.icon className="h-6 w-6 text-white" strokeWidth={2} />
                </div>
                
                <h3 className="mb-3 text-xl text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>

              {/* Subtle shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
