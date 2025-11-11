import { Shield, Lock, Eye, Clock } from "lucide-react";

export function Security() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Robust Safeguarding",
      description: "Your funds are protected in segregated accounts, separate from company operations"
    },
    {
      icon: Lock,
      title: "Premium Encryption",
      description: "Bank-grade 256-bit encryption protects your data at every touchpoint"
    },
    {
      icon: Eye,
      title: "FCA-Regulated",
      description: "Authorised partners ensure compliance with UK financial standards"
    },
    {
      icon: Clock,
      title: "24/7 Protection",
      description: "Round-the-clock monitoring keeps your account secure at all times"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#F5F5F0]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
            Your Money and Data, Protected
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            We combine robust safeguarding with FCA-regulated partners and bank-grade encryption to keep both your money and your data safe—24/7.
          </p>
        </div>

        {/* Security Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="group p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#335CFF]/30 hover:shadow-lg transition-all duration-200">
                <div className="w-12 h-12 bg-[#335CFF]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#335CFF]" />
                </div>
                <h3 className="text-[#101418] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Security Info - Side by Side */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {/* Multi-layered Security */}
          <div className="p-8 bg-gradient-to-br from-[#335CFF]/5 to-[#335CFF]/3 border-2 border-[#335CFF]/10 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#335CFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-[#335CFF]" />
              </div>
              <div>
                <h3 className="text-[#101418] mb-2">
                  Multi-layered Security
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We use 2FA (two-factor authentication) and data encryption across all transactions. Our security infrastructure is constantly monitored and updated to protect against emerging threats, giving you peace of mind every time you use Odola.
                </p>
              </div>
            </div>
          </div>

          {/* Regulated and Trusted */}
          <div className="p-8 bg-gradient-to-br from-[#335CFF]/5 to-[#335CFF]/3 border-2 border-[#335CFF]/10 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#335CFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#335CFF]" />
              </div>
              <div>
                <h3 className="text-[#101418] mb-2">
                  Regulated and Trusted
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Odola Ltd is a distributor of PayrNet Ltd (09883437), which is authorised by the Financial Conduct Authority to provide payment services (FRN 900594). This means every penny in your Odola account is safeguarded in a secure account with an authorised bank or covered through an insurance policy or similar guarantee.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
