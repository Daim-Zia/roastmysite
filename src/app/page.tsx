export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-[90vh] px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            AI-Powered Brutal Honesty
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Roast My Site
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 mb-2">
            Stop guessing what&apos;s wrong with your website.
          </p>
          <p className="text-lg text-zinc-500 mb-10">
            Our AI will tear it apart — then tell you exactly how to fix it.
          </p>

          {/* CTA */}
          <div className="max-w-md mx-auto">
            <a
              href="https://daimzia.gumroad.com/l/website-roast"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg shadow-red-600/25 hover:shadow-red-500/40 text-center"
            >
              Roast My Site → $10
            </a>
            <p className="mt-4 text-sm text-zinc-600">
              You'll enter your website URL at checkout · Results delivered via email in ~60 seconds
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Submit Your URL",
                desc: "Enter any website URL and your email. We'll take a full-page screenshot.",
              },
              {
                step: "2",
                title: "AI Analyzes Everything",
                desc: "Our AI examines design, content, conversion, UX, and technical issues. No sugar coating.",
              },
              {
                step: "3",
                title: "Get Your Roast",
                desc: "Receive a detailed report with specific issues ranked by severity and exact fixes.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-400 font-bold text-lg">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 px-4 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6">
            What You Get
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-lg mx-auto">
            Not a generic checklist. Specific, actionable feedback tailored to
            your site.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🎯",
                title: "First Impression",
                desc: "Does your hero section actually work? We'll tell you if visitors bounce in 3 seconds.",
              },
              {
                icon: "🎨",
                title: "Design Critique",
                desc: "Typography, spacing, colors, hierarchy — what's working and what's a mess.",
              },
              {
                icon: "💰",
                title: "Conversion Issues",
                desc: "CTAs, forms, trust signals. Why visitors aren't clicking that button.",
              },
              {
                icon: "📝",
                title: "Content Analysis",
                desc: "Headlines, copy, readability. Is your message clear or confusing?",
              },
              {
                icon: "🔧",
                title: "Technical Flags",
                desc: "Load time clues, mobile issues, SEO signals — spotted from the screenshot.",
              },
              {
                icon: "🧭",
                title: "Navigation Audit",
                desc: "Is your navigation intuitive? Are you hiding what visitors actually need?",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800"
              >
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        <p>
          Built by{" "}
          <a
            href="https://daimzia.gumroad.com"
            className="text-zinc-400 hover:text-zinc-300 underline underline-offset-2"
          >
            Daim Zia
          </a>
          {" · "}
          <a
            href="https://x.com/Zia_daim"
            className="text-zinc-400 hover:text-zinc-300 underline underline-offset-2"
          >
            @Zia_daim
          </a>
        </p>
      </footer>
    </>
  );
}
