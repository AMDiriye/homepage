// Introduction section - appears below Hero
export function IntroSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F5F5F0]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Content */}
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101418] mb-6 leading-tight">
              A Bridge Between Your Worlds
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Send money in minutes, manage your UK life, save in gold, and support loved ones abroad. All in one app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
