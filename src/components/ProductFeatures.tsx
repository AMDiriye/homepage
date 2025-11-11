// Product Features - Core product areas
import { Wallet, Clock, Shield as ShieldIcon, Coins, TrendingUp, Sparkles, CheckCircle2, Zap, MessageCircle, Globe } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import CrossBorderCalculatorAmountEntered from "../imports/CrossBorderCalculatorAmountEntered-2307-2595";
import goldBarsImage from "figma:asset/cdded7b0b93024e0aa53f3c0405f7966b02d280d.png";

export function ProductFeatures() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Unified container for all subsections */}
        <div className="space-y-16 md:space-y-24">

          {/* 1. Cross-border Transfers */}
          <div className="relative md:pl-20">
            {/* Number badge - Consistent styling */}
            <div className="hidden md:flex absolute -left-2 top-0 items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#27D163]/10 border-2 border-[#27D163] text-[#27D163] flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div className="hidden lg:block w-px h-32 bg-gradient-to-b from-[#27D163]/30 to-transparent" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Content */}
              <div>
                <div className="mb-8">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
                    Send Money with Confidence
                  </h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    We understand that sending money is more than just a transaction. It's about love, community and duty. With Odola, send to friends and family fast and securely.
                  </p>
                </div>

                {/* Key benefits */}
                <div className="space-y-4">
                  {[
                    { icon: Clock, title: "Track every transfer with real-time updates" },
                    { icon: ShieldIcon, title: "Transparent pricing. No hidden fees" },
                    { icon: CheckCircle2, title: "Instant refund if a transfer fails to deliver" }
                  ].map((benefit) => {
                    const Icon = benefit.icon;
                    return (
                      <div key={benefit.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-[#27D163]" />
                        </div>
                        <div>
                          <p className="text-[#101418] mt-2">{benefit.title}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Phone mockup */}
              <div className="relative flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-[280px]">
                  <div className="absolute -inset-4 bg-[#27D163]/8 rounded-3xl blur-2xl" />
                  
                  <div className="scale-75 md:scale-85 origin-center">
                    <PhoneMockup>
                      <CrossBorderCalculatorAmountEntered />
                    </PhoneMockup>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Section - Built for Community */}
          <div className="relative py-16 px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
                  Built for Community, Powered by Trust
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Clear promises. Just honest service for people who deserve it.
                </p>
              </div>

              {/* Guarantees Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: ShieldIcon,
                    title: "Transparent Fees",
                    description: "Clear, upfront pricing on every screen. No hidden charges, ever.",
                    bgColor: "bg-[#27D163]/10",
                    borderColor: "border-[#27D163]/20",
                    iconColor: "text-[#27D163]"
                  },
                  {
                    icon: CheckCircle2,
                    title: "Plain Language",
                    description: "Product disclosures and terms you can actually understand.",
                    bgColor: "bg-[#335CFF]/10",
                    borderColor: "border-[#335CFF]/20",
                    iconColor: "text-[#335CFF]"
                  },
                  {
                    icon: Zap,
                    title: "Instant Refund Guarantee",
                    description: "If a transfer fails to deliver, we refund instantly. No waiting, no hassle.",
                    bgColor: "bg-[#EAC86A]/10",
                    borderColor: "border-[#EAC86A]/20",
                    iconColor: "text-[#EAC86A]"
                  }
                ].map((guarantee) => {
                  const Icon = guarantee.icon;
                  return (
                    <div
                      key={guarantee.title}
                      className="group p-6 bg-white border-2 border-gray-200 rounded-2xl hover:shadow-lg hover:border-gray-300 transition-all duration-200"
                    >
                      <div className={`w-12 h-12 rounded-xl ${guarantee.bgColor} border ${guarantee.borderColor} flex items-center justify-center mb-4`}>
                        <Icon className={`w-6 h-6 ${guarantee.iconColor}`} strokeWidth={2} />
                      </div>
                      <h4 className="text-lg font-bold text-[#101418] mb-2">{guarantee.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{guarantee.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Gold Investing */}
          <div className="relative md:pl-20">
            {/* Number badge - Consistent styling */}
            <div className="hidden md:flex absolute -left-2 top-0 items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#EAC86A]/10 border-2 border-[#EAC86A] text-[#EAC86A] flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div className="hidden lg:block w-px h-32 bg-gradient-to-b from-[#EAC86A]/30 to-transparent" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Content */}
              <div>
                <div className="mb-8">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
                    Save in Gold
                  </h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Lay the foundations for a secure future by saving in gold.
                  </p>
                </div>

                {/* Key benefits */}
                <div className="space-y-4">
                  {[
                    { icon: Sparkles, title: "Buy and sell gold securely from £1" },
                    { icon: TrendingUp, title: "Physical gold safely stored and vaulted" },
                    { icon: Coins, title: "No storage fees; track your investment" }
                  ].map((benefit) => {
                    const Icon = benefit.icon;
                    return (
                      <div key={benefit.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#EAC86A]/10 border border-[#EAC86A]/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-[#EAC86A]" />
                        </div>
                        <div>
                          <p className="text-[#101418] mt-2">{benefit.title}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gold bars image */}
              <div className="relative flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  {/* Simplified glow effect */}
                  <div className="absolute -inset-4 bg-[#EAC86A]/8 rounded-3xl blur-2xl" />
                  
                  {/* Gold bars image */}
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={goldBarsImage}
                      alt="Physical gold bars - secure wealth storage"
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Floating stat badge */}
                  <div className="absolute -bottom-4 -right-4 bg-white border-2 border-[#EAC86A]/30 rounded-2xl px-6 py-4 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#EAC86A]/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#EAC86A]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">From just</p>
                        <p className="text-xl font-bold text-[#101418]">£1</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bridge Between Your Worlds */}
          <div className="relative md:pl-20">
            {/* Number badge - Consistent styling */}
            <div className="hidden md:flex absolute -left-2 top-0 items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#27D163]/10 border-2 border-[#27D163] text-[#27D163] flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div className="hidden lg:block w-px h-32 bg-gradient-to-b from-[#27D163]/30 to-transparent" />
            </div>

            <div className="mx-auto max-w-5xl">
              {/* Heading */}
              <div className="mb-12 text-center">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
                  Built for People Moving Between Worlds
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  Juggling life between countries can be complicated. Odola makes your money management simple.
                </p>
              </div>

              {/* Visual - Connection illustration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#27D163]/30 hover:shadow-lg transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center mb-4">
                    <Wallet className="w-5 h-5 text-[#27D163]" />
                  </div>
                  <p className="text-[#101418] mb-2">UK Life</p>
                  <p className="text-sm text-gray-600 leading-relaxed">Current account and debit cards for easy spending and tracking.</p>
                </div>
                <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#27D163]/30 hover:shadow-lg transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center mb-4">
                    <Globe className="w-5 h-5 text-[#27D163]" />
                  </div>
                  <p className="text-[#101418] mb-2">Family Abroad</p>
                  <p className="text-sm text-gray-600 leading-relaxed">Fast, reliable transfers. Make it easy to support the people who matter most.</p>
                </div>
                <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#27D163]/30 hover:shadow-lg transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-[#EAC86A]/10 border border-[#EAC86A]/20 flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5 text-[#EAC86A]" />
                  </div>
                  <p className="text-[#101418] mb-2">Build Wealth</p>
                  <p className="text-sm text-gray-600 leading-relaxed">Save and gift gold to loved ones. Cultural tradition meets modern wealth-building.</p>
                </div>
                <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#27D163]/30 hover:shadow-lg transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center mb-4">
                    <MessageCircle className="w-5 h-5 text-[#27D163]" />
                  </div>
                  <p className="text-[#101418] mb-2">Reliable Support</p>
                  <p className="text-sm text-gray-600 leading-relaxed">Helpful customer support—including weekends and festival peaks.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
