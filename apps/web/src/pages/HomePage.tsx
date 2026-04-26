import { useNavigate } from 'react-router-dom'
import {
  Shield,
  ShieldCheck,
  Database,
  Eye,
  Zap,
  ArrowRight,
  Landmark,
  Search,
  FileText,
  Users,
  ChevronRight,
  LayoutDashboard,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const navigate = useNavigate()
  const { jwtToken, user } = useAuth()

  const getDashboardRoute = () => {
    if (!user) return '/login'
    if (user.role === 'admin') return '/admin'
    if (user.role === 'officer') return '/officer'
    return '/landowner'
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar - Kenyan Government Style */}
      <nav className="sticky top-0 z-30 bg-white border-b-4 border-[#BB0000] shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="bg-[#BB0000] rounded-lg p-2">
              <Landmark className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 text-lg leading-tight">ArdhiLink</span>
              <span className="text-[10px] text-gray-500 leading-tight">Land Registry Kenya</span>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => navigate('/verify')}
              className="hidden sm:flex items-center gap-1.5 text-sm text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium border border-gray-200"
            >
              <Search className="w-4 h-4" />
              Verify Land
            </button>
            {jwtToken && user ? (
              <button
                onClick={() => navigate(getDashboardRoute())}
                className="flex items-center gap-2 text-sm bg-[#006600] text-white px-4 py-2 rounded-lg hover:bg-[#005500] font-medium shadow-sm"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="text-sm bg-[#BB0000] text-white px-5 py-2 rounded-lg hover:bg-[#990000] font-medium shadow-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero - Kenyan Style */}
      <section className="relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-50 border border-[#006600] text-[#006600] text-xs font-medium px-3 py-1.5 rounded-lg mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Powered by Blockchain Technology
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
              Secure Your Land
              <br />
              <span className="text-[#006600]">
                Hudumia Ardhi Yako
              </span>
            </h1>
            <p className="text-base text-gray-600 mb-8 leading-relaxed max-w-md">
              Transparent, tamper-proof land registration powered by blockchain. Eliminating fraud, ensuring integrity, and automating land transfers across Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {jwtToken && user ? (
                <button
                  onClick={() => navigate(getDashboardRoute())}
                  className="bg-[#BB0000] text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-[#990000] transition flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Go to Dashboard
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="bg-[#BB0000] text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-[#990000] transition flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => navigate('/verify')}
                className="border-2 border-[#006600] text-[#006600] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-green-50 transition flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                Verify Land Title
              </button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 text-center">
              <div className="border-l-2 border-[#BB0000] pl-3">
                <p className="text-2xl font-bold text-gray-900">99.9%</p>
                <p className="text-xs text-gray-500">Uptime</p>
              </div>
              <div className="border-l-2 border-[#006600] pl-3">
                <p className="text-2xl font-bold text-gray-900">5,000+</p>
                <p className="text-xs text-gray-500">Land Titles</p>
              </div>
              <div className="border-l-2 border-gray-900 pl-3">
                <p className="text-2xl font-bold text-gray-900">100%</p>
                <p className="text-xs text-gray-500">Secured</p>
              </div>
            </div>
          </div>
          <div className="relative hidden md:block">
            <img
              src="/illustrations/blockchain.svg"
              alt="Blockchain land registry"
              className="relative w-full max-w-lg mx-auto drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features - Kenyan Government Style */}
      <section className="bg-white border-t-4 border-[#006600] px-4 sm:px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why ArdhiLink?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leveraging blockchain technology to rebuild trust and transparency in Kenya's land administration system.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Fraud Prevention', desc: 'Immutable blockchain records eliminate double-titling and unauthorized alterations.', accent: 'bg-red-50 text-[#BB0000] border-[#BB0000]' },
              { icon: Database, title: 'Data Integrity', desc: 'Tamper-proof distributed ledger ensures your land information remains accurate forever.', accent: 'bg-green-50 text-[#006600] border-[#006600]' },
              { icon: Eye, title: 'Full Transparency', desc: 'Complete public visibility of land records and complete transaction history.', accent: 'bg-gray-50 text-gray-900 border-gray-900' },
              { icon: Zap, title: 'Smart Contracts', desc: 'Automated ownership transfers reduce bureaucracy and processing time.', accent: 'bg-red-50 text-[#BB0000] border-[#BB0000]' },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-lg p-6 border-2 border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center mb-4 ${f.accent}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works - Kenyan Style */}
      <section className="px-4 sm:px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/illustrations/handshake.svg"
              alt="Trust and collaboration"
              className="w-full max-w-md mx-auto drop-shadow-lg"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Jinsi Inavyofanya Kazi</h2>
            <p className="text-gray-600 mb-8">Simple, secure, and transparent land registration process.</p>
            <div className="space-y-6">
              {[
                { num: 1, icon: FileText, title: 'Register Your Land', desc: 'Submit your land registration with title deed details and supporting documents to the system.' },
                { num: 2, icon: Users, title: 'Officer Verification', desc: 'Trained registry officers review and verify the authenticity of all submitted land records.' },
                { num: 3, icon: ShieldCheck, title: 'Blockchain Recording', desc: 'Approved records are permanently stored on Ethereum blockchain, creating an immutable audit trail.' },
              ].map((s) => (
                <div key={s.num} className="flex gap-4 group">
                  <div className="bg-[#006600] text-white w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition">
                    <s.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#BB0000] uppercase tracking-wider mb-1">
                      Step {s.num}
                    </p>
                    <h3 className="font-bold text-gray-900 mb-1.5">{s.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Kenyan Government Style */}
      <section className="px-4 sm:px-6 pb-20 pt-8">
        <div className="max-w-7xl mx-auto rounded-xl px-8 py-16 text-center bg-[#006600] relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
          <div className="relative">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-lg text-white text-xs font-semibold mb-4">
              🇰🇪 Government of Kenya Initiative
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Secure Your Land Rights Today
            </h2>
            <p className="text-white/90 mb-8 text-base max-w-2xl mx-auto leading-relaxed">
              Join thousands of Kenyans securing their land ownership with blockchain technology. 
              Transparent, tamper-proof, and trusted by government.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {jwtToken && user ? (
                <button
                  onClick={() => navigate(getDashboardRoute())}
                  className="bg-white text-[#006600] px-8 py-3.5 rounded-lg text-sm font-bold hover:bg-gray-100 transition shadow-lg flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Open Dashboard
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="bg-white text-[#006600] px-8 py-3.5 rounded-lg text-sm font-bold hover:bg-gray-100 transition shadow-lg flex items-center justify-center gap-2"
                >
                  Access Platform
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={() => navigate('/verify')}
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-sm font-bold hover:bg-white/10 transition flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Verify Land Title
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Government Style */}
      <footer className="bg-gray-900 text-white px-4 py-8 border-t-4 border-[#BB0000]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-[#BB0000] rounded-lg p-2">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">ArdhiLink</span>
          </div>
          <p className="text-gray-400 text-sm mb-2">
            © {new Date().getFullYear()} ArdhiLink - Blockchain Land Registry Kenya
          </p>
          <p className="text-gray-500 text-xs">
            Enhancing transparency, security, and trust in land administration. <br />
            Harambee - Working together for a better Kenya.
          </p>
        </div>
      </footer>
    </div>
  )
}
