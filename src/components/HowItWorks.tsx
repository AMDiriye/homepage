import { UserPlus, Send, Sparkles } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { TransferScreen } from "./app-screens/TransferScreen";

const steps = [
  {
    icon: UserPlus,
    title: "Open your account",
    description: "5 minutes. Just your ID and UK address.",
    detail: "Download the app, verify your identity, and you're ready to send",
    time: "5 min",
  },
  {
    icon: Send,
    title: "Send money home",
    description: "See the fee upfront. Track every step. Instant refund guarantee.",
    detail: "Enter amount → See exact cost → Confirm → Track delivery",
    time: "2 hours",
  },
  {
    icon: Sparkles,
    title: "Build wealth automatically",
    description: "Optional: Save in gold with every transfer from £1.",
    detail: "Set your save rate once, then every transfer builds your future",
    time: "Automatic",
  },
];

export function HowItWorks() {
  return (
    <section className="py-32 md:py-40 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-gray-900 mb-6">
            How it works
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Start sending in minutes, not days
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-7 top-20 w-0.5 h-24 bg-gradient-to-b from-emerald-200 to-transparent hidden md:block" />
                )}

                <div className="grid md:grid-cols-[auto_1fr] gap-8 items-start">
                  {/* Icon & Number */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
                      <step.icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="px-3 py-1 bg-gray-100 rounded-full">
                      <p className="text-xs text-gray-600">{step.time}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <h3 className="text-2xl md:text-3xl text-gray-900 mb-2">
                        {index + 1}. {step.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Detail box */}
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                      <p className="text-sm text-gray-700">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Example transaction with Phone Mockup */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Phone Mockup showing real transfer */}
            <div className="relative flex items-center justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-[380px] mx-auto">
                {/* Subtle glow */}
                <div className="absolute -inset-8 bg-gradient-to-br from-emerald-300/10 via-emerald-200/5 to-transparent blur-3xl -z-10" />
                
                {/* Responsive scaling for phone mockup */}
                <div className="scale-[0.85] md:scale-90 lg:scale-100 origin-top">
                  <PhoneMockup>
                    <TransferScreen />
                  </PhoneMockup>
                </div>

                {/* Floating badges */}
                <div className="absolute -left-4 top-1/4 md:-left-12 max-w-[180px] p-3 bg-white rounded-2xl shadow-xl shadow-gray-900/10 border border-gray-100">
                  <p className="text-xs text-gray-700 mb-1">
                    <span className="text-emerald-600 font-semibold">₱745.30</span> arrives
                  </p>
                  <p className="text-[10px] text-gray-500">Same day delivery</p>
                </div>

                <div className="absolute -right-4 bottom-1/3 md:-right-12 max-w-[180px] p-3 bg-white rounded-2xl shadow-xl shadow-gray-900/10 border border-gray-100">
                  <p className="text-xs text-gray-700 mb-1">
                    <span className="text-gray-900 font-semibold">£1.99</span> total fee
                  </p>
                  <p className="text-[10px] text-gray-500">No hidden charges</p>
                </div>
              </div>
            </div>

            {/* Example breakdown */}
            <div className="order-1 lg:order-2">
              <div className="p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-3xl">
                <p className="text-sm text-gray-500 mb-6">Example transfer:</p>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">You send</span>
                    <span className="text-2xl text-gray-900">£100.00</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Transfer fee</span>
                    <span className="text-gray-700">£1.99</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Exchange rate</span>
                    <span className="text-emerald-600 font-medium">1 GBP = 74.53 PHP</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <span className="text-gray-600">Family receives</span>
                    <span className="text-2xl text-emerald-600">₱745.30</span>
                  </div>
                  
                  <div className="pt-4">
                    <p className="text-xs text-gray-500">
                      Delivery time: Same day • Instant refund if delivery fails
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional note */}
              <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <p className="text-sm text-emerald-800">
                  <span className="font-semibold">See it all in the app:</span> Track your transfer in real-time, contact support instantly, and view your complete transaction history.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
