import { ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "figma:asset/c8af445ee3aa43430b0fce664c2a38aa873ba460.png";

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
      {/* Simplified background - single subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#27D163]/3 via-white to-[#F5F5F0]/50" />
      
      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Left Column - Content */}
          <div className="space-y-8 lg:pr-8">
            {/* Heading */}
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-[#101418] mb-6">
                Your Money.<br />
                <span className="text-[#27D163]">Always in Your Control</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-xl">
                The money app for your global life. Send, spend, save in gold, all with support that actually cares.
              </p>
            </div>

            {/* Key Features - Improved contrast */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#27D163] flex-shrink-0 mt-0.5" />
                <span className="text-lg text-[#101418]">UK current account & debit cards</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#27D163] flex-shrink-0 mt-0.5" />
                <span className="text-lg text-[#101418]">Fast international transfers with transparent pricing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#27D163] flex-shrink-0 mt-0.5" />
                <span className="text-lg text-[#101418]">Save with gold from just £1</span>
              </div>
            </div>

            {/* CTA Section */}
            <div className="space-y-6">
              <div>
                <Button
                  size="lg"
                  className="bg-[#27D163] hover:bg-[#27D163]/90 text-white px-10 py-7 rounded-full shadow-lg transition-all duration-200 group text-lg"
                >
                  Download Odola Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-sm text-gray-500 mt-3">
                  Available on iOS and Android
                </p>
              </div>

              {/* Trust badges - Improved design */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#335CFF]/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#335CFF]" />
                  </div>
                  <span className="text-sm text-[#101418]">FCA Regulated</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#335CFF]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#335CFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#101418]">Bank-grade Security</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              {/* Simplified glow effect */}
              <div className="absolute -inset-4 bg-[#27D163]/8 rounded-3xl blur-2xl" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={heroImage}
                  alt="Diverse Odola customers - established migrants from around the world"
                  className="w-full h-auto object-cover"
                  loading="eager"
                  fetchpriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}