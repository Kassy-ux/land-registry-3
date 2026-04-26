import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'sonner'
import {
  Wallet,
  Mail,
  Lock,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Landmark,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const demoAccounts = [
  { role: 'Admin', email: 'admin@land.ke', password: 'admin123', accent: 'bg-[#BB0000]' },
  { role: 'Officer', email: 'officer@land.ke', password: 'officer123', accent: 'bg-[#006600]' },
  { role: 'Landowner', email: 'landowner@land.ke', password: 'landowner123', accent: 'bg-gray-900' },
]

export default function LoginPage() {
  const { connectWallet, login, needsName } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [walletLoading, setWalletLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const handleWallet = async () => {
    try {
      setWalletLoading(true)
      
      // Check if MetaMask is installed
      if (!window.ethereum) {
        toast.error('MetaMask not detected. Please install MetaMask browser extension first.')
        window.open('https://metamask.io/download/', '_blank')
        return
      }
      
      await connectWallet()
      if (!needsName) navigate('/landowner')
    } catch (err: any) {
      console.error('Wallet connection error:', err)
      if (err.message?.includes('User rejected')) {
        toast.error('Connection cancelled')
      } else if (err.message?.includes('MetaMask not found')) {
        toast.error('Please install MetaMask browser extension')
        window.open('https://metamask.io/download/', '_blank')
      } else {
        toast.error(err.message || 'Failed to connect wallet')
      }
    } finally {
      setWalletLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await api.post('/auth/login', { email, password })
      login(res.data.token, res.data.user)
      toast.success(`Welcome back!`, { duration: 2500 })
      const role = res.data.user.role
      if (role === 'admin') navigate('/admin')
      else if (role === 'officer') navigate('/officer')
      else navigate('/landowner')
    } catch {
      toast.error('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const useDemo = (acc: typeof demoAccounts[number]) => {
    setEmail(acc.email)
    setPassword(acc.password)
    toast.info(`Filled in ${acc.role} credentials`, { duration: 2000 })
  }

  const copy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(text)
    setTimeout(() => setCopied(null), 1200)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left side - illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#006600] p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
        <div className="relative">
          <Link to="/" className="inline-flex items-center gap-2 text-white">
            <div className="bg-white/20 backdrop-blur p-2 rounded-lg">
              <Landmark className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold">ArdhiLink</span>
              <span className="text-xs opacity-80">Land Registry Kenya</span>
            </div>
          </Link>
        </div>
        <div className="relative flex flex-col items-center text-white text-center">
          <img
            src="/illustrations/login.svg"
            alt="Sign in"
            className="w-full max-w-md mb-6 drop-shadow-2xl"
          />
          <h2 className="text-3xl font-bold mb-3">Secure Land Ownership</h2>
          <p className="text-white/90 text-sm max-w-sm">
            Access your dashboard to register, transfer, or verify land parcels secured by blockchain technology.
          </p>
        </div>
        <div className="relative grid grid-cols-3 gap-3 text-white">
          {[
            { label: 'Records', value: '5,000+' },
            { label: 'Transfers', value: '1,200' },
            { label: 'Officers', value: '24' },
          ].map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur rounded-lg p-3 text-center border border-white/20">
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-xs text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-6">
            <div className="bg-[#BB0000] p-2 rounded-lg">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900">ArdhiLink</span>
              <span className="text-xs text-gray-500">Land Registry Kenya</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
          <p className="text-sm text-gray-500 mb-6">
            Sign in to access your dashboard
          </p>

          {/* Wallet button */}
          <button
            onClick={handleWallet}
            disabled={walletLoading}
            className="w-full bg-[#006600] text-white py-3 rounded-lg font-medium hover:bg-[#005500] transition disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {walletLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wallet className="w-4 h-4" />
            )}
            Connect MetaMask — Landowner
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-xs">or with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border-2 border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#006600] focus:border-[#006600]"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border-2 border-gray-200 rounded-lg pl-9 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#006600] focus:border-[#006600]"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#BB0000] text-white py-3 rounded-lg font-medium hover:bg-[#990000] transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Sign in
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-7 border-2 border-[#006600] rounded-lg p-4 bg-green-50">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-[#006600]" />
              <p className="text-xs font-semibold text-gray-700">Demo credentials</p>
              <span className="ml-auto text-[10px] uppercase tracking-wider text-gray-500">click to fill</span>
            </div>
            <div className="space-y-2">
              {demoAccounts.map((acc) => (
                <div
                  key={acc.email}
                  className="flex items-center gap-3 p-2 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition"
                >
                  <button
                    onClick={() => useDemo(acc)}
                    className="flex-1 flex items-center gap-3 text-left min-w-0"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${acc.accent} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                    >
                      {acc.role[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-gray-900">{acc.role}</p>
                      <p className="text-[11px] text-gray-500 font-mono truncate">
                        {acc.email} · {acc.password}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => copy(`${acc.email} / ${acc.password}`)}
                    className="text-gray-400 hover:text-gray-700 p-1.5"
                    title="Copy"
                  >
                    {copied === `${acc.email} / ${acc.password}` ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            <Link to="/verify" className="hover:text-indigo-600">
              Public verification →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
