import { Target } from "lucide-react";

const userTypes = [
  {
    persona: "Nurses and caregivers",
    location: "London → Manila",
    image: "https://images.unsplash.com/photo-1675186914580-94356f7c012c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwc21pbGluZ3xlbnwxfHx8fDE3NjE2ODQzMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    need: "You deserve a service that lets you save for family weddings in gold while sending money monthly. Get support that feels like family—because we understand your journey.",
    role: "Healthcare workers",
  },
  {
    persona: "Shop owners",
    location: "Birmingham → Dhaka",
    image: "https://images.unsplash.com/photo-1687422808311-a776f467a468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYnVzaW5lc3MlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYxNjgzOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    need: "You need transparent fees upfront—no surprises, no hidden charges. When you send school fees quarterly, you deserve human support in Bengali who takes time to explain everything clearly.",
    role: "Small business owners",
  },
  {
    persona: "Drivers and shift workers",
    location: "Manchester → Karachi",
    image: "https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3V0aCUyMGFzaWFuJTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY4Mzk0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    need: "Working multiple jobs? You need phone support in Urdu when you have questions—no delays, no compliance holds. Your name shouldn't slow you down from helping family.",
    role: "Taxi drivers and workers",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-gradient-to-r from-emerald-200/10 via-blue-200/10 to-purple-200/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200/50 rounded-full">
            <Target className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs text-emerald-700">Bridge-building: Understanding your needs</span>
          </div>
          <h2 className="mb-4 text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            <span className="text-gray-900">Building for migrants </span>
            <span className="bg-gradient-to-r from-emerald-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              creating their future
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            We're designing Odola for people who deserve better than what's out there
          </p>
        </div>

        {/* User Types Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {userTypes.map((user) => (
            <div
              key={user.persona}
              className="group bg-white border border-gray-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-gray-900/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={user.image}
                  alt={`Representative user: ${user.persona}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Need description */}
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                  {user.need}
                </p>

                {/* User type */}
                <div className="border-t border-gray-100 pt-6">
                  <p className="text-gray-900 mb-1">{user.persona}</p>
                  <p className="text-sm text-gray-600 mb-1">{user.role}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{user.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* What we're building - pre-launch stats */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl text-emerald-600 mb-2">6+</p>
              <p className="text-sm text-gray-600">Corridors at launch</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl text-blue-600 mb-2">12+</p>
              <p className="text-sm text-gray-600">Languages</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl text-purple-600 mb-2">Minutes</p>
              <p className="text-sm text-gray-600">Target delivery</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl text-amber-600 mb-2">£0</p>
              <p className="text-sm text-gray-600">Monthly fees</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
