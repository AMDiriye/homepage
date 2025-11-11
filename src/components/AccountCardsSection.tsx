// Account and Cards section - UK account features
import { Wallet, CreditCard, Bell } from "lucide-react";
import odolaCard from "figma:asset/2a80407057dc6ad400ace51876550184da0b4664.png";

export function AccountCardsSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-gradient-to-b from-[#F5F5F0]/30 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <div className="mb-8">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
                  One Account.<br />Everyday Spending.
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Create your Odola account in minutes and start using it right away.
                </p>
                  
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                      <Wallet className="w-5 h-5 text-[#27D163]" />
                    </div>
                    <p className="text-[#101418] mt-2">Current account and virtual debit card</p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                      <CreditCard className="w-5 h-5 text-[#27D163]" />
                    </div>
                    <p className="text-[#101418] mt-2">Physical card for spending at home and abroad</p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#27D163]/10 border border-[#27D163]/20 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-5 h-5 text-[#27D163]" />
                    </div>
                    <p className="text-[#101418] mt-2">Instant notifications to track your spend</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual - Odola Debit Card */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* Simplified glow effect */}
                <div className="absolute -inset-4 bg-[#27D163]/8 rounded-3xl blur-2xl" />
                
                {/* Card image */}
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={odolaCard}
                    alt="Odola Visa Debit Card"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
