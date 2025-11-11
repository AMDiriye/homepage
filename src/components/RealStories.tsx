import { Users } from "lucide-react";

const userScenarios = [
  {
    persona: "Care workers",
    location: "London → Manila",
    scenario: "Send £300 monthly for your niece's education while saving in gold for family weddings. Everything from one app, so you know exactly where your money is and where it is going.",
    role: "Nurses and caregivers",
    highlight: "Save while you send",
  },
  {
    persona: "Taxi drivers",
    location: "Birmingham → Karachi",
    scenario: "Working multiple jobs? Odola takes the stress away by combining accounts, international transfers and gold savings in one, simple app. Get support with no delays, no hassle.",
    role: "Drivers and shift workers",
    highlight: "Peace-of-mind support",
  },
  {
    persona: "Students",
    location: "Manchester → Nairobi",
    scenario: "Send in a few simple steps via bank transfer, cash pick-up or mobile money. Timely updates on your transfer status, with instant refunds if something goes wrong.",
    role: "Students and young professionals",
    highlight: "Real-time transfer tracking",
  },
];

export function RealStories() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#F5F5F0]/50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#101418] mb-4">
            Built for People Like You
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            We understand your journey because we've lived it. Here's how Odola will help.
          </p>
        </div>

        {/* User Scenarios Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {userScenarios.map((scenario, index) => (
            <div
              key={`${scenario.persona}-${scenario.location}-${index}`}
              className="group bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#27D163]/30 transition-all duration-200"
            >
              {/* Content */}
              <div className="p-6">
                {/* Highlight badge - Using brand color */}
                <div className="inline-block px-4 py-2 bg-[#27D163]/10 text-[#27D163] border border-[#27D163]/20 rounded-full mb-4">
                  {scenario.highlight}
                </div>
                {/* Scenario description */}
                <p className="text-base text-[#101418] leading-relaxed">
                  {scenario.scenario}
                </p>


              </div>
            </div>
          ))}
        </div>

        {/* Cultural acknowledgment */}
        <div className="mt-10 text-center max-w-2xl mx-auto">
        </div>
      </div>
    </section>
  );
}
