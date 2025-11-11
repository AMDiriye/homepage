// UK Account Features - UK account, debit card, domestic transfers
import { CreditCard, PoundSterling, Wallet, Zap, Shield, Users } from "lucide-react";

export function UKAccountFeatures() {
  const features = [
    {
      icon: Wallet,
      title: "UK Account with Sort Code and Account Number",
      description: "Get a full UK account with your own sort code and account number. Receive your salary, set up direct debits, and manage your money like any UK account.",
      details: [
        "UK sort code and account number",
        "Receive salary and payments",
        "Set up direct debits and standing orders"
      ],
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50"
    },
    {
      icon: CreditCard,
      title: "Premium Visa Debit Card",
      description: "Spend anywhere Visa is accepted, in the UK and abroad. No foreign transaction fees on your international purchases.",
      details: [
        "Visa debit card accepted worldwide",
        "Contactless payments up to £100",
        "Zero foreign transaction fees",
        "Free ATM withdrawals in the UK"
      ],
      gradient: "from-blue-500 to-indigo-500",
      bgGradient: "from-blue-50 to-indigo-50"
    },
    {
      icon: PoundSterling,
      title: "Free UK Domestic Transfers",
      description: "Send money to any UK account instantly with Faster Payments. No fees, no waiting, just instant transfers.",
      details: [
        "Instant Faster Payments transfers",
        "No fees for UK transfers",
        "Send to any UK bank account",
        "Available 24/7, even on weekends"
      ],
      gradient: "from-violet-500 to-purple-500",
      bgGradient: "from-violet-50 to-purple-50"
    }
  ];

  const additionalBenefits = [
    {
      icon: Zap,
      title: "Instant notifications",
      description: "Get real-time alerts for every transaction"
    },
    {
      icon: Shield,
      title: "Protected by UK regulations",
      description: "Your money is safeguarded and FCA regulated"
    },
    {
      icon: Users,
      title: "Account in your name",
      description: "Full account ownership with your details"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full mb-6">
            <Wallet className="w-4 h-4" />
            <span className="text-sm">Your UK Account</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Everything you need for life in the UK
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            A complete UK account with a debit card and instant transfers—so you can manage your UK money and send home, all in one place.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className={`relative p-8 bg-gradient-to-br ${feature.bgGradient} rounded-3xl border border-gray-200/50 hover:shadow-xl transition-shadow duration-300`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Details List */}
                <ul className="space-y-3">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${feature.gradient} mt-2 flex-shrink-0`} />
                      <span className="text-sm text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Additional Benefits Bar */}
        <div className="bg-gradient-to-r from-gray-50 to-emerald-50/30 rounded-2xl p-8 border border-gray-200/50">
          <div className="grid md:grid-cols-3 gap-8">
            {additionalBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{benefit.title}</p>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real example callout */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="p-6 bg-white border border-emerald-200 rounded-2xl shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-gray-900 mb-2 leading-relaxed">
                  "I use my Odola account for everything—my salary goes in, I pay my rent and bills, and then send money home to Lagos. All from one app."
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-px h-4 bg-gray-300" />
                  <p className="text-sm text-gray-600">Chioma A., London</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
