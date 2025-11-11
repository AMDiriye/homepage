import { useState } from "react";
import { ArrowRight, Shield, Clock, DollarSign } from "lucide-react";
import { Button } from "./ui/button";

const corridors = [
  {
    from: "UK",
    to: "Nigeria",
    flag: "🇳🇬",
    amount: "£500",
    receives: "₦450,000",
    fee: "£2.99",
    time: "2 hours",
    rate: "900 NGN",
  },
  {
    from: "UK",
    to: "India",
    flag: "🇮🇳",
    amount: "£500",
    receives: "₹52,500",
    fee: "£2.99",
    time: "3 hours",
    rate: "105 INR",
  },
  {
    from: "UK",
    to: "Pakistan",
    flag: "🇵🇰",
    amount: "£500",
    receives: "Rs 175,000",
    fee: "£2.99",
    time: "2 hours",
    rate: "350 PKR",
  },
  {
    from: "UK",
    to: "Ghana",
    flag: "🇬🇭",
    amount: "£500",
    receives: "GH₵ 7,500",
    fee: "£2.99",
    time: "4 hours",
    rate: "15 GHS",
  },
];

const guarantees = [
  {
    icon: Shield,
    title: "Instant Refund Guarantee",
    description: "If we can't deliver your transfer, instant refund—no waiting, no hassle.",
  },
  {
    icon: Clock,
    title: "Live ETA Tracking",
    description: "Track every pound from send to arrival. Real-time status updates.",
  },
  {
    icon: DollarSign,
    title: "No Hidden Spreads",
    description: "Transparent exchange rates. What you see is exactly what you get.",
  },
];

export function TransparencySection() {
  const [selectedCorridor, setSelectedCorridor] = useState(0);
  const corridor = corridors[selectedCorridor];

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-gradient-to-r from-emerald-50 to-emerald-100/50 border border-emerald-200/50 rounded-full">
            <span className="text-xs text-emerald-700">Clarity pillar: Transparent by design</span>
          </div>
          <h2 className="mb-6 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            <span className="text-gray-900">See exactly what you pay, </span>
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              what arrives, when it gets there
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Up-front fees. Live ETAs. Plain-language screens. No surprises, ever.
          </p>
        </div>

        {/* Corridor Calculator */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-900/5 overflow-hidden">
            {/* Corridor Selector */}
            <div className="border-b border-gray-100 p-6 bg-gray-50/50">
              <p className="text-sm text-gray-600 mb-4">Select corridor:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {corridors.map((c, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCorridor(index)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedCorridor === index
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="text-3xl mb-2">{c.flag}</div>
                    <div className="text-sm text-gray-900">{c.from} → {c.to}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Transfer Details */}
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8">
                {/* You Send */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">You send</p>
                  <p className="text-3xl text-gray-900">{corridor.amount}</p>
                  <p className="text-sm text-gray-500 mt-1">From your Odola account</p>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <ArrowRight className="w-8 h-8 text-emerald-500" />
                </div>

                {/* They Receive */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">They receive</p>
                  <p className="text-3xl text-gray-900">{corridor.receives}</p>
                  <p className="text-sm text-gray-500 mt-1">In {corridor.to}</p>
                </div>
              </div>

              {/* Breakdown */}
              <div className="mt-8 p-6 bg-gray-50 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Exchange rate</span>
                  <span className="text-sm text-gray-900">£1 = {corridor.rate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Transfer fee</span>
                  <span className="text-sm text-gray-900">{corridor.fee}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <span className="text-sm text-gray-900">Expected arrival</span>
                  <span className="text-sm text-emerald-600 font-medium">~{corridor.time}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>Instant refund if we can't deliver—guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantees Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {guarantees.map((guarantee) => (
            <div
              key={guarantee.title}
              className="p-6 bg-white border border-gray-200 rounded-2xl hover:shadow-lg hover:shadow-gray-900/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4">
                <guarantee.icon className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <h4 className="text-lg text-gray-900 mb-2">{guarantee.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{guarantee.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
