import { useState } from 'react'
import { toast } from 'sonner'
import {
  Search as SearchIcon,
  Loader2,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Database,
  ExternalLink,
  Copy,
  Check,
  User,
} from 'lucide-react'
import api from '../services/api'

export default function SearchRecords() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await api.get(`/verify/${encodeURIComponent(query)}`)
      setResult(res.data)
    } catch {
      toast.error('Record not found')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    setCopiedAddress(address)
    toast.success('Copied!', { duration: 2000 })
    setTimeout(() => setCopiedAddress(null), 2000)
  }

  const statusColor = (s: string) => {
    if (s === 'approved') return 'bg-green-100 text-green-700'
    if (s === 'rejected') return 'bg-red-100 text-red-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Search Records</h2>
        <p className="text-gray-500 text-sm mt-1">Search and verify land records on the blockchain</p>
      </div>

      <form onSubmit={handleSearch} className="bg-white border border-gray-200 rounded-2xl p-6 mb-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Enter title number (e.g. LR/2024/001)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#006600]"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#006600] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#005500] disabled:opacity-50 flex items-center gap-2 transition shadow-sm"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SearchIcon className="w-4 h-4" />}
            {loading ? 'Searching...' : 'Verify'}
          </button>
        </div>
      </form>

      {result && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{result.titleNumber}</h3>
              <p className="text-sm text-gray-500">Land Parcel Details</p>
            </div>
            <span className={`text-xs px-3 py-1.5 rounded-full font-semibold capitalize ${statusColor(result.status)}`}>
              {result.status}
            </span>
          </div>

          {result.status === 'approved' ? (
            <>
              <div className="grid grid-cols-2 gap-4 text-sm border-t border-gray-100 pt-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Location</p>
                  <p className="font-medium text-gray-900">{result.location || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Size</p>
                  <p className="font-medium text-gray-900">{result.size ? `${result.size} acres` : 'N/A'}</p>
                </div>
                {result.createdAt && (
                  <div className="col-span-2">
                    <p className="text-gray-400 text-xs mb-1">Registration Date</p>
                    <p className="font-medium text-gray-900">
                      {new Date(result.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                )}
              </div>

              {/* Current Owner from Database */}
              {result.currentOwnerName && (
                <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-[#006600]" />
                <p className="text-sm font-semibold text-gray-700">Current Owner</p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-3 space-y-2">
                <p className="font-medium text-gray-900">{result.currentOwnerName}</p>
                {result.currentOwnerWallet && (
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-xs text-gray-600 break-all flex-1">
                      {result.currentOwnerWallet}
                    </p>
                    <button
                      onClick={() => copyAddress(result.currentOwnerWallet)}
                      className="shrink-0 p-1.5 hover:bg-green-100 rounded-lg transition"
                      title="Copy address"
                    >
                      {copiedAddress === result.currentOwnerWallet ? (
                        <Check className="w-4 h-4 text-[#006600]" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-500" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Blockchain Info */}
          {result.onChain && result.onChain.currentOwner && result.onChain.currentOwner !== '0x0000000000000000000000000000000000000000' && (
            <div className="border-t border-gray-100 pt-4">
              <p className="text-gray-400 text-xs mb-2">Blockchain Owner Address</p>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <p className="font-mono text-xs text-gray-700 break-all flex-1">{result.onChain.currentOwner}</p>
                <button
                  onClick={() => copyAddress(result.onChain.currentOwner)}
                  className="shrink-0 p-1.5 hover:bg-gray-100 rounded-lg transition"
                  title="Copy address"
                >
                  {copiedAddress === result.onChain.currentOwner ? (
                    <Check className="w-4 h-4 text-[#006600]" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-500" />
                  )}
                </button>
              </div>
            </div>
          )}

          {result.onChain ? (
            <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span className="text-xs text-green-700 font-medium">Verified on blockchain</span>
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <span className="text-xs text-yellow-700 font-medium">Not yet recorded on-chain</span>
            </div>
          )}

          {result.onChain?.transferHistory?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-gray-500" />
                <p className="text-sm font-medium text-gray-700">Transfer History</p>
              </div>
              <div className="space-y-2">
                {result.onChain.transferHistory.map((t: any, i: number) => (
                  <div key={i} className="text-xs bg-gray-50 rounded-xl p-3 flex items-center gap-2">
                    <span className="font-mono text-gray-500">{t.from?.slice(0, 10)}…</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                    <span className="font-mono text-gray-500">{t.to?.slice(0, 10)}…</span>
                    {t.txHash && (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${t.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto text-[#006600] hover:underline flex items-center gap-1 font-semibold"
                      >
                        Etherscan <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
            </>
          ) : (
            <div className="border-t border-gray-100 pt-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 text-center">
                <AlertTriangle className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
                <h4 className="text-base font-semibold text-gray-900 mb-2">Not Approved</h4>
                <p className="text-sm text-gray-600">
                  This land parcel is currently <span className="font-semibold">{result.status}</span>.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Detailed information will be available once approved by land registry officers.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
