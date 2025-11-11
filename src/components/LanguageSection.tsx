import { MapPin, Users, Heart } from "lucide-react";

const corridors = [
  { from: "UK", to: "Nigeria", flag: "🇳🇬" },
  { from: "UK", to: "India", flag: "🇮🇳" },
  { from: "UK", to: "Pakistan", flag: "🇵🇰" },
  { from: "UK", to: "Ghana", flag: "🇬🇭" },
  { from: "UK", to: "Bangladesh", flag: "🇧🇩" },
  { from: "UK", to: "Kenya", flag: "🇰🇪" },
];

export function LanguageSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-gray-900 text-white relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Main Content */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-white/10 border border-white/20 rounded-full">
            <span className="text-xs text-emerald-400">Bridge-building pillar: Diaspora-first access</span>
          </div>
          
          <h2 className="mb-6 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            Built for People Moving Between Worlds
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Supporting family back home while building your future here. We understand the journey because we've lived it.
          </p>
        </div>

        {/* Corridor Map */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="p-8 md:p-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl text-white">Your corridors, optimised</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {corridors.map((corridor) => (
                <div
                  key={`${corridor.from}-${corridor.to}`}
                  className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-3xl mb-2 text-center">{corridor.flag}</div>
                  <div className="text-xs text-gray-400 text-center">{corridor.from} → {corridor.to}</div>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-400 leading-relaxed">
              Every corridor designed with you in mind—local ID tips, community partnerships, and rates that respect your hard work.
            </p>
          </div>
        </div>

        {/* Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 md:p-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl">
            <div className="absolute top-8 right-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="mb-6">
              <blockquote className="text-xl md:text-2xl text-white leading-relaxed">
                Imagine a service that finally gets it. Send money home to your family during festivals without worrying about hidden fees or delays. Get support in Yoruba, Igbo, Hindi, Urdu, Tagalog—whatever language feels like home.
              </blockquote>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-white font-medium">The service you deserve</p>
                <p className="text-sm text-gray-400">Built for all corridors, all communities</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
                <Heart className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-emerald-400">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cultural acknowledgment */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-400 leading-relaxed">
            We're here during Diwali, Eid, Christmas, and every moment that matters. 
            Your journey—supporting family, building wealth across borders, creating opportunity—inspires everything we build.
          </p>
        </div>
      </div>
    </section>
  );
}
