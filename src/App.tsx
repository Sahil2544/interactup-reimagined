import "./index.css"

type FeatureCard = {
  id: number
  title: string
  description: string
  icon: string
  color: string
}

const features: FeatureCard[] = [
  {
    id: 1,
    title: "30-Second Speaker Booth",
    description: "Impromptu speaking challenge with real-time waveform, filler word detection, and confidence scoring",
    icon: "🎙️",
    color: "navy",
  },
  {
    id: 2,
    title: "Streak Rewards System",
    description: "Gamified progress with certificates, LinkedIn verification, and level progression",
    icon: "🏆",
    color: "teal",
  },
  {
    id: 3,
    title: "Find Your Circle",
    description: "3-question quiz to match users with initiatives based on their profile and goals",
    icon: "🔍",
    color: "navy",
  },
  {
    id: 4,
    title: "Mind Nutrients",
    description: "Weekly peer teaching sessions on case studies, valuation frameworks, and startup models",
    icon: "💡",
    color: "teal",
  },
  {
    id: 5,
    title: "Startup Launchpad",
    description: "Co-founder matching, MVP testing, and peer checking sessions for early-stage products",
    icon: "🚀",
    color: "navy",
  },
  {
    id: 6,
    title: "Active Competitions",
    description: "Public speaking showcases, debate tournaments, and wellness socials across the community",
    icon: "📅",
    color: "teal",
  },
]

export default function App() {
  return (
    <html lang="en" className="min-h-screen bg-bgLight">
      <body className="font-sans antialiased">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="#home" className="text-navy font-display text-xl font-bold tracking-tight">
              InteractUp
            </a>
            <div className="hidden md:flex items-center gap-8">
              <a href="#immersion" className="text-gray-600 hover:text-navy transition-college">Immersion</a>
              <a href="#booth" className="text-gray-600 hover:text-navy transition-college">Speak Booth</a>
              <a href="#gallery" className="text-gray-600 hover:text-navy transition-college">Event Gallery</a>
              <a href="#streak" className="text-gray-600 hover:text-navy transition-college">Streak Arena</a>
              <a href="#matchmaker" className="text-gray-600 hover:text-navy transition-college">Circle Matches</a>
              <a href="#announcements" className="text-gray-600 hover:text-navy transition-college">Announcements</a>
              <a href="#startup" className="text-gray-600 hover:text-navy transition-college">Startup Launch</a>
              <a href="#nutrients" className="text-gray-600 hover:text-navy transition-college">Mind Nutrients</a>
              <a href="#impact" className="text-gray-600 hover:text-navy transition-college">Impact & Brand</a>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full bg-navy px-4 py-2 text-white text-sm font-medium hover:opacity-90 transition-opacity">
                Login
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen bg-gradient-to-b from-bgLight via-white to-navy relative">
          <div className="max-w-7xl mx-auto h-full flex flex-col justify-center py-12 px-6">
            <div className="max-w-3xl">
              <p className="mb-6 text-lg text-gray-400">A premium ecosystem for ambitious minds</p>
              <h1 className="mt-4 text-5xl md:text-6xl font-bold text-navy leading-tight mb-6">
                Conquer Stage Fear<br />
                Master Public Speaking
              </h1>
              <p className="mb-8 text-lg text-gray-500">
                Join 5000+ active members in a supportive community focused on impromptu speaking, wellness, and authentic connections.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="rounded-lg bg-teal px-8 py-3 text-white text-sm font-medium hover:bg-navy/90 transition-college"
                >
                  Start 30s Challenge
                </button>
                <button
                  className="rounded-lg border-2 border-navy px-8 py-3 text-navy text-sm font-medium hover:bg-navy hover-text-white transition-all"
                >
                  Explore Community
                </button>
              </div>
            </div>
            <div className="mt-12 flex justify-center pt-8">
              <div className="flex items-center gap-6 text-gray-400">
                <span>100% Free</span>
                <span>Designed For All Student Builders</span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-64 h-64 bg-teal/10 rounded-full blur-xl opacity-50"></div>
        </section>

        {/* Features / Pillars Section */}
        <section id="impact" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="mb-6 text-lg text-gray-400">Built on three core pillars</p>
              <h2 className="text-4xl md:text-5xl font-bold text-navy">Development & Happiness</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className="bg-white rounded-2xl p-8 border teal border-gray-100 hover:border-navy hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-500 line-clamp-2">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speaker Booth Section */}
        <section id="booth" className="py-24 px-6 bg-navy text-white relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="mb-4 text-teal-400">Live Impromptu Speaking</p>
                <h2 className="text-5xl font-bold mb-6">30-Second Speaker Booth</h2>
                <p className="text-gray-300 mb-8">
                  Click "Start Challenge", get a spontaneous Gen-Z topic, speak for 30 seconds,
                  and get an instant confidence diagnostic scorecard with real-time waveform visualization.
                </p>
                <div className="space-y-4">
                  <button
                    className="rounded-full bg-teal-500 px-6 py-3 text-white font-medium hover:bg-teal-400 transition-college"
                  >
                    Start 30s Challenge
                  </button>
                  <button
                    className="rounded-full border-2 border-white px-6 py-3 text-white font-medium hover:bg-white/10 transition-college"
                  >
                    Skip Topic
                  </button>
                </div>
              </div>
              <div className="relative">
                <div
                  id="speaker-canvas"
                  className="relative h-64 w-full rounded-2xl bg-gray-800 overflow-hidden border-4 border-navy"
                >
                  <canvas
                    id="waveform-canvas"
                    className="w-full h-full"
                    style={{ height: "400px", width: "100%" }}
                  />
                </div>
                <div className="absolute -top-2 -right-2 bg-navy text-white text-xs px-3 py-1 rounded">
                  00:30
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Find Your Circle Section */}
        <section id="matchmaker" className="py-24 px-6 bg-bgLight relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="mb-6 text-lg text-gray-400">Discover your ideal community</p>
              <h2 className="text-4xl font-bold text-navy">Find Your Circle</h2>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-100">
              <p className="mb-6 text-lg">Answer 3 brief questions to determine which InteractUp initiatives suit your immediate goals:</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div>
                  <select
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-navy"
                  >
                    <option>College / University Student</option>
                    <option>MBA Student, CA, or Finance Professional</option>
                    <option>Early Stage Founder or Entrepreneur</option>
                    <option>General Corporate Working Professional</option>
                    <option>Creative Writer, Actor, or Artist</option>
                  </select>
                </div>
                <div>
                  <select
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-navy"
                  >
                    <option>
                      Impromptu Speaking, Stage Fear & Fluency
                    </option>
                    <option>
                      Personal Branding & LinkedIn Networks
                    </option>
                    <option>
                      Mental Wellness, Support & True Friends
                    </option>
                    <option>
                      Corporate Casing, Excel & Valuation Modelling
                    </option>
                    <option>
                      Pitching Startups & Raising Venture Funding
                    </option>
                  </select>
                </div>
                <div>
                  <select
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-navy"
                  >
                    <option>
                      Highly consistent: Active weekly meetings
                    </option>
                    <option>Flexible: Bi-weekly workshops & panels</option>
                    <option>Casual: Weekend debates & open DMs</option>
                  </select>
                </div>
              </div>
              <button
                className="w-full rounded-lg bg-teal px-8 py-3 text-white text-sm font-medium hover:bg-navy/90 transition-college"
              >
                Generate My Match
              </button>
            </div>
          </div>
        </section>

        {/* Announcements Section */}
        <section id="announcements" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="mb-4 text-teal-400">Community Updates</p>
                <h2 className="text-5xl font-bold">Stay Updated</h2>
                <p className="text-gray-400 mb-8">
                  Stay updated with live community milestones, debate schedules, and open workshop slots.
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Mrs. Shukla's Fluency Chapters</h3>
                    <p className="text-gray-300 text-sm">Mon/Wed slots open - batch sizes capped at 4 people</p>
                    <button className="text-teal hover:underline text-sm">Book Slot Allocation</button>
                  </div>
                  <div>
                    <h3 className="font-medium">Connect Circle: Bangalore Meetup</h3>
                    <p className="text-gray-300 text-sm">Offline chapter mixer next weekend</p>
                    <button className="text-teal hover:underline text-sm">Request Invite</button>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <p className="text-teal font-medium">Global Achievement</p>
                  <p className="text-gray-300 mt-2">
                    InteractUp Crosses 5,000 Confident Builders
                  </p>
                  <p className="text-sm text-gray-400">
                    Solved 400+ business casing outlines
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <p className="text-teal font-medium">Event This Week</p>
                  <p className="text-gray-300 mt-2">Debate Championship - Finals</p>
                  <p className="text-sm text-gray-400">Join the live competition</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Startup Launchpad Section */}
        <section id="startup" className="py-24 px-6 bg-navy text-white relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="mb-4 text-teal-400">Turn Theories into Execution</p>
                <h2 className="text-5xl font-bold">Startup Launchpad</h2>
                <p className="text-gray-300 mb-8">
                  Co-create early-stage products and track operational checklists with peer ownership.
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">MVP Testing</h3>
                    <p className="text-gray-300 text-sm">Launch a functional mockup to the community</p>
                  </div>
                  <div>
                    <h3 className="font-medium">Co-Founder Matchmaking</h3>
                    <p className="text-gray-300 text-sm">
                      Connect with CA, MBA, and tech minds
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium">Venture Pitching</h3>
                    <p className="text-gray-300 text-sm">Share outlines inside safe showcases</p>
                  </div>
                </div>
                <button
                  className="mt-6 rounded-lg bg-teal px-8 py-3 text-white text-sm font-medium hover:bg-navy/90 transition-college"
                >
                  Submit Pitch Deck
                </button>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-navy">
                  <p className="text-navy font-medium">Co-Founder Matching Portal</p>
                  <p className="text-gray-300 mt-2">
                    Submit your idea outline and required skills
                  </p>
                  <p className="text-sm text-gray-400">
                    Our system matches you directly with compatible profiles
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-navy">
                  <p className="text-navy font-medium">Venture Pitching</p>
                  <p className="text-gray-300 mt-2">Share outlines and pitch files</p>
                  <p className="text-sm text-gray-400">Safe weekend showcases</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mind Nutrients Section */}
        <section id="nutrients" className="py-24 px-6 bg-bgLight relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="mb-4 text-teal-400">Weekly Peer Sharing</p>
                <h2 className="text-5xl font-bold">Mind Nutrients</h2>
                <p className="text-gray-400 mb-8">
                  Every week, groups of 6-7 student builders pick complex modern topics to study
                  independently and then teach in 10 minutes.
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">How It Operates</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                      <li>Rapid thought structuring under strict timers</li>
                      <li>
                        Accelerate upskilling by teaching others what you learn
                      </li>
                      <li>
                        Build lasting, zero-jealousy professional networks
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium">Apply to Invite-Only Circle</h3>
                    <p className="text-gray-300 text-sm">
                      Batches are strictly invite-only. Apply to the weekend active showcase.
                    </p>
                    <button className="text-teal hover:underline text-sm">
                      Apply for Invite Allocation
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-navy">
                  <p className="text-navy font-medium">Topic Examples</p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Operations and casing frameworks</li>
                    <li>Startup valuation models</li>
                    <li>Market sizing and growth strategies</li>
                  </ul>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-navy">
                  <p className="text-navy font-medium">Benefits</p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Refines rapid thought structuring</li>
                    <li>Accelerates upskilling by teaching</li>
                    <li>Builds lasting professional networks</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Competitions Section */}
        <section className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="mb-6 text-lg text-gray-400">Active Competitions & Showcases</p>
              <h2 className="text-4xl font-bold text-navy">Live Competitions</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Competition cards would go here */}
              <div
                className="bg-white rounded-2xl p-8 border border-gray-100 text-center"
              >
                <p className="text-gray-400">No active competitions</p>
              </div>
              <div
                className="bg-white rounded-2xl p-8 border border-gray-100 text-center"
              >
                <p className="text-gray-400">No active competitions</p>
              </div>
              <div
                className="bg-white rounded-2xl p-8 border border-gray-100 text-center"
              >
                <p className="text-gray-400">No active competitions</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 bg-navy text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              <div>
                <h3 className="font-bold text-2xl mb-6">InteractUp</h3>
                <p className="text-gray-300">
                  A premium ecosystem for ambitious minds focused on impromptu speaking,
                  wellness, and authentic connections.
                </p>
                <div className="mt-6 flex gap-4">
                  <a
                    href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                    target="_blank"
                    className="text-gray-300 hover:text-teal transition-college"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="https://wa.me/918383848516"
                    target="_blank"
                    className="text-gray-300 hover:text-teal transition-college"
                  >
                    +91 83838 48516
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-4">Navigation</h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#home"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Home Lounge
                    </a>
                  </li>
                  <li>
                    <a
                      href="#immersion"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Immersion
                    </a>
                  </li>
                  <li>
                    <a
                      href="#booth"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Speak Booth
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gallery"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Event Gallery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#streak"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Streak Arena
                    </a>
                  </li>
                  <li>
                    <a
                      href="#matchmaker"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Circle Matches
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Audiences</h4>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="text-gray-300 hover:text-white transition-college">
                      Students
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-white transition-college">
                      Colleges
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-white transition-college">
                      Companies
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-white transition-college">
                      Communities
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#about"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#initiatives"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Initiatives
                    </a>
                  </li>
                  <li>
                    <a
                      href="#streak-system"
                      className="text-gray-300 hover:text-white transition-college"
                    >
                      Streak Ladder
                    </a>
                  </li>
                  <li>
                    <a href="#committee" className="text-gray-300 hover:text-white transition-college">
                      Core Committee
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-800 text-center">
              <p className="text-gray-400 text-sm">© 2026 InteractUp Community. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Mobile Menu (hidden on md+) */}
        <div className="md:hidden">
          <button
            className="fixed top-6 right-6 p-3 rounded-lg bg-navy text-white hover:bg-navy/90"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </body>
    </html>
  )
}