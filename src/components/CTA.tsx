import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function CTA() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-[#F5F5F0]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative p-12 md:p-20 lg:p-24 bg-gradient-to-br from-[#27D163]/8 to-[#27D163]/4 border-2 border-[#27D163]/20 rounded-3xl overflow-hidden">
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#27D163]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#27D163]/5 rounded-full blur-3xl" />
          
          <div className="relative text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
              Start Sending in 5 Minutes
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of people managing their money with confidence
            </p>

            <Button
              size="lg"
              className="bg-[#27D163] hover:bg-[#27D163]/90 text-white px-10 py-7 rounded-full shadow-lg transition-all duration-200 group text-lg"
            >
              Download Odola Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <p className="text-sm text-gray-500 mt-4">
              Available on iOS and Android
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
