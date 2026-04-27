import { useState, useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ClipboardList,
  Search as SearchIcon,
  CheckCircle2,
  XCircle,
  Inbox,
  Loader2,
  MapPin,
  FileText,
  History,
  BarChart3,
  Building2,
  Clock,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react'
import api from '../services/api'
import DashboardLayout from '../components/DashboardLayout'
import TransferHistory from './TransferHistory'

type Parcel = { id: number; titleNumber: string; location: string; size: number; status: string }

const statusColor = (s: string) => {
  if (s === 'approved') return 'bg-green-100 text-green-700'
  if (s === 'rejected') return 'bg-red-100 text-red-600'
  return 'bg-yellow-100 text-yellow-700'
}

function EmptyState({ Icon, title, desc }: { Icon: any; title: string; desc: string }) {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-50 rounded-2xl mb-4">
        <Icon className="w-6 h-6 text-gray-300" />
      </div>
      <p className="font-medium text-gray-500">{title}</p>
      <p className="text-sm text-gray-400 mt-1">{desc}</p>
    </div>
  )
}

function Registry({
  parcels,
  refresh,
}: {
  parcels: Parcel[]
  refresh: () => void
}) {
  const [registryTab, setRegistryTab] = useState<'pending' | 'history'>('pending')
  const [loadingAction, setLoadingAction] = useState<{ id: number; action: 'approve' | 'reject' } | null>(null)
  const pending = parcels.filter(p => p.status === 'pending')
  const history = parcels.filter(p => p.status !== 'pending')

  const handleApprove = async (id: number) => {
    let loadingToast: string | number | undefined
    try {
      setLoadingAction({ id, action: 'approve' })
      loadingToast = toast.loading('Approving parcel...')
      await api.patch(`/parcels/${id}/approve`)
      toast.dismiss(loadingToast)
      toast.success('Parcel approved!', { duration: 3000 })
      refresh()
    } catch (err: any) {
      if (loadingToast) toast.dismiss(loadingToast)
      toast.error(err.response?.data?.error || 'Failed to approve')
    } finally {
      setLoadingAction(null)
    }
  }

  const handleReject = async (id: number) => {
    let loadingToast: string | number | undefined
    try {
      setLoadingAction({ id, action: 'reject' })
      loadingToast = toast.loading('Rejecting parcel...')
      await api.patch(`/parcels/${id}/reject`)
      toast.dismiss(loadingToast)
      toast.success('Parcel rejected', { duration: 3000 })
      refresh()
    } catch (err: any) {
      if (loadingToast) toast.dismiss(loadingToast)
      toast.error(err.response?.data?.error || 'Failed to reject')
    } finally {
      setLoadingAction(null)
    }
  }

  return (
    <div className="p-6 max-w-5xl">
      <p className="text-gray-500 text-sm mb-6">Review and approve pending land registrations.</p>

      <div className="flex border border-gray-200 rounded-xl p-1 bg-white mb-6 w-fit">
        <button
          onClick={() => setRegistryTab('pending')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2 ${
            registryTab === 'pending' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Pending Lands
          {pending.length > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
              {pending.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setRegistryTab('history')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            registryTab === 'history' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          History
        </button>
      </div>

      {registryTab === 'pending' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          {pending.length === 0 ? (
            <EmptyState Icon={Inbox} title="Inbox Zero" desc="There are no pending land registrations to review." />
          ) : (
            <div className="space-y-3">
              {pending.map(p => (
                <div
                  key={p.id}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-xl flex-wrap gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-yellow-100 text-yellow-700 rounded-xl flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{p.titleNumber}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {p.location} · {p.size} acres
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleApprove(p.id)}
                      disabled={loadingAction?.id === p.id}
                      className="bg-[#006600] text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#005500] disabled:opacity-50 disabled:cursor-wait flex items-center gap-1.5 transition"
                    >
                      {loadingAction?.id === p.id && loadingAction?.action === 'approve' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Approving...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleReject(p.id)}
                      disabled={loadingAction?.id === p.id}
                      className="bg-red-100 text-red-600 px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-200 disabled:opacity-50 disabled:cursor-wait flex items-center gap-1.5 transition"
                    >
                      {loadingAction?.id === p.id && loadingAction?.action === 'reject' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Rejecting...
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {registryTab === 'history' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          {history.length === 0 ? (
            <EmptyState Icon={ClipboardList} title="No history yet" desc="Approved or rejected parcels will appear here." />
          ) : (
            <div className="space-y-3">
              {history.map(p => (
                <div key={p.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{p.titleNumber}</p>
                    <p className="text-xs text-gray-500">{p.location} · {p.size} acres</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor(p.status)}`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Statistics({ parcels }: { parcels: Parcel[] }) {
  const [transfers, setTransfers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTransfers = async () => {
      try {
        const res = await api.get('/transfers/history')
        console.log('Transfers API Response:', res.data)
        const transfersData = Array.isArray(res.data) ? res.data : []
        console.log('Transfers set to state:', transfersData)
        setTransfers(transfersData)
      } catch (err) {
        console.error('Failed to fetch transfers:', err)
        setTransfers([])
      } finally {
        setLoading(false)
      }
    }
    fetchTransfers()
  }, [])

  const approved = parcels.filter(p => p.status === 'approved')
  const pending = parcels.filter(p => p.status === 'pending')
  const rejected = parcels.filter(p => p.status === 'rejected')
  const totalLands = parcels.length
  const recentTransfers = Array.isArray(transfers) ? transfers.slice(0, 5) : []

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Minimalistic Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">System Overview</h2>
        <p className="text-sm text-gray-500">Key metrics and recent activity</p>
      </div>

      {/* Clean Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">{totalLands}</p>
          <p className="text-sm text-gray-500">Total Parcels</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">{approved.length}</p>
          <p className="text-sm text-gray-500">Approved</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">{pending.length}</p>
          <p className="text-sm text-gray-500">Pending Review</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <History className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">{transfers.length}</p>
          <p className="text-sm text-gray-500">Transfers</p>
        </div>
      </div>

      {/* Registration Breakdown - Simple */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <h3 className="font-semibold text-gray-900 mb-6">Registration Status</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Approved</span>
              <span className="font-medium text-gray-900">{approved.length} of {totalLands}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div 
                className="bg-green-600 h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${totalLands > 0 ? (approved.length / totalLands) * 100 : 0}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Pending</span>
              <span className="font-medium text-gray-900">{pending.length} of {totalLands}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div 
                className="bg-yellow-500 h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${totalLands > 0 ? (pending.length / totalLands) * 100 : 0}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Rejected</span>
              <span className="font-medium text-gray-900">{rejected.length} of {totalLands}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div 
                className="bg-red-500 h-2.5 rounded-full transition-all duration-300" 
                style={{ width: `${totalLands > 0 ? (rejected.length / totalLands) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transfers - Clean List */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Transfer Activity</h3>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
          </div>
        ) : recentTransfers.length === 0 ? (
          <div className="text-center py-12">
            <History className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-500">No transfers yet</p>
            <p className="text-xs text-gray-400 mt-1">Transfer activity will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTransfers.map((t: any) => (
              <div key={t.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{t.land?.titleNumber || 'N/A'}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t.seller?.name || 'Unknown'} → {t.buyer?.name || 'Unknown'}
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                  Completed
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Verify() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResult, setSearchResult] = useState<any>(null)
  const [searchLoading, setSearchLoading] = useState(false)

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSearchLoading(true)
      const res = await api.get(`/verify/${encodeURIComponent(searchQuery)}`)
      setSearchResult(res.data)
    } catch {
      toast.error('Parcel not found')
      setSearchResult(null)
    } finally {
      setSearchLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-3xl">
      <p className="text-gray-500 text-sm mb-6">Search and verify land records on the blockchain.</p>
      <form onSubmit={handleVerify} className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Enter title number (e.g., LR/2024/001)"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={searchLoading}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
          >
            {searchLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SearchIcon className="w-4 h-4" />}
            Verify
          </button>
        </div>
      </form>
      {searchResult && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">{searchResult.titleNumber}</h2>
            <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColor(searchResult.status)}`}>
              {searchResult.status}
            </span>
          </div>
          <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
            <div className="flex justify-between"><span className="text-gray-500">Location</span><span className="font-medium">{searchResult.location || 'N/A'}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Size</span><span className="font-medium">{searchResult.size ? `${searchResult.size} acres` : 'N/A'}</span></div>
            {searchResult.createdAt && (
              <div className="flex justify-between">
                <span className="text-gray-500">Registration Date</span>
                <span className="font-medium">
                  {new Date(searchResult.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            )}
            {searchResult.onChain ? (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-500">On-chain Owner</span>
                  <span className="font-mono text-xs">{searchResult.onChain.currentOwner?.slice(0, 10)}...</span>
                </div>
                <div className="mt-3 bg-green-50 rounded-xl p-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-700 font-medium">Verified on blockchain</span>
                </div>
              </>
            ) : (
              <div className="mt-3 bg-yellow-50 rounded-xl p-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <span className="text-xs text-yellow-700 font-medium">Not yet recorded on-chain</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const titleByPath: Record<string, string> = {
  '/officer': 'Registry Administration',
  '/officer/statistics': 'System Statistics',
  '/officer/history': 'Transfer History',
  '/officer/verify': 'Verify Title',
}

export default function OfficerDashboard() {
  const [parcels, setParcels] = useState<Parcel[]>([])
  const location = useLocation()
  const navigate = useNavigate()

  const fetchParcels = () => {
    api.get('/parcels/all').then(r => setParcels(r.data)).catch(() => {})
  }

  useEffect(() => { fetchParcels() }, [])

  const pending = parcels.filter(p => p.status === 'pending')

  const items = [
    { path: '/officer', label: 'Registry', icon: ClipboardList, end: true, badge: pending.length },
    { path: '/officer/statistics', label: 'Statistics', icon: BarChart3 },
    { path: '/officer/history', label: 'Transfer History', icon: History },
    { path: '/officer/verify', label: 'Verify Title', icon: SearchIcon },
  ]

  // Workaround: stay on the page after navigate (no flash needed)
  void navigate

  return (
    <DashboardLayout
      items={items}
      brand="Land Registry"
      subtitle="Registry Officer"
      accent="blue"
      title={titleByPath[location.pathname] || 'Officer'}
    >
      <Routes>
        <Route index element={<Registry parcels={parcels} refresh={fetchParcels} />} />
        <Route path="statistics" element={<Statistics parcels={parcels} />} />
        <Route path="history" element={<TransferHistory />} />
        <Route path="verify" element={<Verify />} />
      </Routes>
    </DashboardLayout>
  )
}
