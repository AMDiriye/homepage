import { Sparkles, TrendingUp, Shield, Coins } from "lucide-react";
import { Button } from "./ui/button";

const benefits = [
  {
    icon: Coins,
    title: "Start with £1",
    description: "No minimum investment. Build wealth at your own pace, automatically with each send.",
  },
  {
    icon: TrendingUp,
    title: "Cultural and Practical",
    description: "Gold represents lasting value across generations—now in digital form, accessible daily.",
  },
  {
    icon: Shield,
    title: "Clear Risks and Costs",
    description: "Transparent pricing. Understand what you're buying, why it matters, and how to sell anytime.",
  },
];

export function GoldWealth() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-br from-amber-50 via-yellow-50/50 to-white relative overflow-hidden">
      {/* Gold glow effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-yellow-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-300/20 rounded-full blur-3xl" />
      
      {/* Subtle shimmer pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#fbbf2410_1px,transparent_1px),linear-gradient(to_bottom,#fbbf2410_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-amber-100 to-yellow-100 border border-amber-200/50 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs text-amber-700">Empowering pillar: Build wealth on your terms</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
                <span className="block text-gray-900">Save in Gold</span>
                <span className="block bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-500 bg-clip-text text-transparent">
                  While You Send
                </span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Build your family's future with every transfer. Automatically invest in gold—a trusted store of value across cultures, now accessible from £1.
              </p>
            </div>

            {/* How it works */}
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm border border-amber-200/30 rounded-2xl">
              <h3 className="text-lg text-gray-900">How it works:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">1</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-900 font-medium">Choose your save rate:</span> Round up each transfer, or save a fixed percentage (e.g., 5% of every send).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">2</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-900 font-medium">Automatic investing:</span> Each time you send money home, Odola converts your savings into gold.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">3</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-900 font-medium">Track and sell anytime:</span> Watch your wealth grow. Sell back to cash instantly when you need it.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white px-8 py-6 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300"
              >
                Start Building Wealth
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 rounded-full border-2 border-amber-300 hover:border-amber-400 bg-white/50 hover:bg-white text-gray-900 transition-all duration-300"
              >
                Learn About Gold
              </Button>
            </div>
          </div>

          {/* Right - Benefits Grid */}
          <div className="space-y-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="group p-6 bg-white/80 backdrop-blur-sm border border-amber-200/30 hover:border-amber-300/50 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-amber-500/20">
                    <benefit.icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-2">{benefit.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Trust badge */}
            <div className="p-6 bg-white/80 backdrop-blur-sm border border-amber-200/30 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm text-gray-900 font-medium">Why gold?</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Gold holds cultural significance across communities—a symbol of trust, tradition, and lasting value. 
                Odola makes it accessible in digital form, so you can preserve wealth while staying liquid.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
