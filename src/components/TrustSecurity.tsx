import { Shield, Lock, FileCheck, Activity } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "FCA Authorised",
    description: "Odola Ltd partners with PayrNet Limited, authorised by the Financial Conduct Authority (FRN: 900594).",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "256-bit encryption, two-factor authentication, and biometric login. Your data is protected by industry-leading standards.",
  },
  {
    icon: Activity,
    title: "Real-Time Status Tracking",
    description: "Track every pound from send to arrival. Fraud controls that explain actions. No guessing, ever.",
  },
  {
    icon: FileCheck,
    title: "Audit-Ready Records",
    description: "Plain-language transaction history. Export statements anytime. Full transparency for peace of mind.",
  },
];

export function TrustSecurity() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-emerald-200/20 via-blue-200/20 to-purple-200/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200/50 rounded-full">
            <span className="text-xs text-emerald-700">Trust pillar: Safe and dependable</span>
          </div>
          <h2 className="mb-4 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            <span className="text-gray-900">Your money and data </span>
            <span className="bg-gradient-to-r from-emerald-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              protected with precision
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Regulated, encrypted, and transparent. Every safeguard designed to earn and keep your trust.
          </p>
        </div>

        {/* Trust Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {trustFeatures.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-gray-300 rounded-3xl transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/5"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-emerald-500/20">
                  <feature.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Customer Success Story */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200/50 rounded-3xl">
            <div className="order-2 md:order-1">
              <div className="mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/80 border border-blue-200/50 rounded-full mb-4">
                  <span className="text-xs text-blue-700">Customer Success Story</span>
                </div>
              </div>
              <h4 className="text-2xl text-gray-900 mb-4">
                "I trust Odola with my family's financial security"
              </h4>
              <p className="text-gray-600 leading-relaxed mb-4">
                "After being let down by other services, Odola's instant refund guarantee and transparent tracking gave me peace of mind. 
                When there was an issue with my transfer, they fixed it within hours. That's the kind of security I need when sending money home to my parents."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1680878903102-92692799ef36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMGJhbmtpbmd8ZW58MXx8fHwxNzYxNjgzOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Amara O."
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-900">Amara O.</p>
                  <p className="text-xs text-gray-600">Odola User • London → Lagos</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1680878903102-92692799ef36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwaG9uZSUyMGJhbmtpbmd8ZW58MXx8fHwxNzYxNjgzOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Happy Odola customer"
                className="w-full h-full object-cover aspect-[4/3] md:aspect-square"
              />
            </div>
          </div>
        </div>

        {/* Regulatory Info */}
        <div className="max-w-5xl mx-auto">
          <div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/50 rounded-3xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Shield className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-lg text-gray-900 mb-2">Regulated and Protected</h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Odola Ltd (Company No. 16180580) is a distributor of PayrNet Limited (FCA FRN: 900594). 
                  Your funds are held in segregated bank accounts with regulated credit institutions, 
                  in accordance with Electronic Money Regulations 2011.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="px-3 py-1 bg-white border border-emerald-200 rounded-full">
                    <span className="text-xs text-emerald-700">FCA Authorised</span>
                  </div>
                  <div className="px-3 py-1 bg-white border border-emerald-200 rounded-full">
                    <span className="text-xs text-emerald-700">Segregated Accounts</span>
                  </div>
                  <div className="px-3 py-1 bg-white border border-emerald-200 rounded-full">
                    <span className="text-xs text-emerald-700">EMR 2011 Compliant</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
