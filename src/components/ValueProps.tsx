import { Shield, Coins, Heart } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { GoldVaultScreen } from "./app-screens/GoldVaultScreen";

const values = [
  {
    icon: Shield,
    title: "Transparent",
    headline: "You always know the cost",
    description: "See exactly what you pay and what arrives—before you send. Instant refund if delivery fails. No hidden fees, no surprises.",
    quote: "\"I can finally budget properly. The fee is right there, upfront.\"",
    author: "Priya S., London → Mumbai",
    gradient: "from-emerald-500 to-teal-500",
    bgGradient: "from-emerald-50 to-teal-50/30",
  },
  {
    icon: Coins,
    title: "Empowering",
    headline: "Build wealth in gold",
    description: "Save automatically as you send. Gold from £1—cultural tradition meets modern wealth-building. Track, hold, or sell anytime.",
    quote: "\"Every transfer builds my children's future. Gold they can trust.\"",
    author: "Ahmed H., Birmingham → Karachi",
    gradient: "from-amber-500 to-yellow-500",
    bgGradient: "from-amber-50 to-yellow-50/30",
  },
  {
    icon: Heart,
    title: "Human",
    headline: "Support in your language",
    description: "Real humans, fast response. English, Hindi, Yoruba, Igbo, Urdu—even on weekends and festivals when you need us most.",
    quote: "\"Diwali evening, I had an urgent issue. Support answered in Hindi within minutes.\"",
    author: "Rajesh K., Manchester → Delhi",
    gradient: "from-blue-500 to-purple-500",
    bgGradient: "from-blue-50 to-purple-50/30",
  },
];

export function ValueProps() {
  return (
    <section className="py-32 md:py-40 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-gray-900 mb-6">
            Three simple promises
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Designed for people who work hard for themselves and their families
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="space-y-24 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center shadow-lg`}>
                  <value.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>

                {/* Title */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">{value.title}</p>
                  <h3 className="text-3xl md:text-4xl text-gray-900 mb-4">
                    {value.headline}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>

              {/* Visual - Phone Mockup for Gold, Quote for others */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""} flex items-center justify-center`}>
                {value.title === "Empowering" ? (
                  // Gold Vault Screen for "Empowering" value
                  <div className="relative max-w-[360px] w-full mx-auto">
                    {/* Subtle glow matching the gradient */}
                    <div className={`absolute -inset-8 bg-gradient-to-br ${value.gradient} opacity-5 blur-3xl`} />
                    
                    {/* Phone mockup with responsive scaling */}
                    <div className="scale-[0.85] md:scale-90 lg:scale-100 origin-top">
                      <PhoneMockup>
                        <GoldVaultScreen />
                      </PhoneMockup>
                    </div>

                    {/* Floating quote badge */}
                    <div className="absolute -bottom-4 -right-4 md:-right-8 max-w-[200px] p-4 bg-white rounded-2xl shadow-xl shadow-gray-900/10 border border-gray-100">
                      <p className="text-xs text-gray-700 mb-2 italic leading-relaxed">
                        {value.quote}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className={`w-1 h-6 bg-gradient-to-b ${value.gradient} rounded-full`} />
                        <p className="text-[10px] text-gray-600">{value.author}</p>
                      </div>
                    </div>

                    {/* Floating stats badge */}
                    <div className="absolute -top-4 -left-4 md:-left-8 max-w-[180px] p-3 bg-white rounded-2xl shadow-xl shadow-amber-500/10 border border-amber-200/50">
                      <p className="text-xs text-gray-700 mb-1">
                        <span className="text-amber-600 font-semibold">12.830g</span> saved
                      </p>
                      <p className="text-[10px] text-gray-500">£1023.23 value</p>
                    </div>
                  </div>
                ) : (
                  // Quote cards for other values
                  <div className={`relative p-8 bg-gradient-to-br ${value.bgGradient} rounded-3xl border border-gray-200/50`}>
                    {/* Quote mark decoration */}
                    <div className={`absolute top-6 right-6 text-6xl opacity-10 bg-gradient-to-br ${value.gradient} bg-clip-text text-transparent`}>
                      "
                    </div>
                    
                    <div className="relative space-y-4">
                      <p className="text-lg text-gray-700 leading-relaxed italic">
                        {value.quote}
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        <div className={`w-1 h-8 bg-gradient-to-b ${value.gradient} rounded-full`} />
                        <p className="text-sm text-gray-600">{value.author}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info - Corridors */}
        <div className="mt-32 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl text-gray-900 mb-4">
              Built for your corridors
            </h3>
            <p className="text-lg text-gray-600">
              Optimised routes, local partnerships, support in your language
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { flag: "🇳🇬", route: "UK → Nigeria" },
              { flag: "🇮🇳", route: "UK → India" },
              { flag: "🇵🇰", route: "UK → Pakistan" },
              { flag: "🇬🇭", route: "UK → Ghana" },
              { flag: "🇧🇩", route: "UK → Bangladesh" },
              { flag: "🇰🇪", route: "UK → Kenya" },
            ].map((corridor) => (
              <div
                key={corridor.route}
                className="px-6 py-3 bg-gray-50 border border-gray-200 rounded-full hover:border-emerald-300 hover:bg-emerald-50/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{corridor.flag}</span>
                  <span className="text-sm text-gray-700">{corridor.route}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
