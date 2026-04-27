import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import { History, ExternalLink, Filter, Users, Building2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

type Transfer = {
  id: number
  landId: number
  transactionDate: string
  txHash: string | null
  land: {
    titleNumber: string
    location: string
    size: number
  }
  seller: {
    name: string
    email: string
    walletAddress: string | null
  }
  buyer: {
    name: string
    email: string
    walletAddress: string | null
  }
}

export default function TransferHistory() {
  const { user, jwtToken } = useAuth()
  const [transfers, setTransfers] = useState<Transfer[]>([])
  const [loading, setLoading] = useState(true)
  const [userRole, setUserRole] = useState<string>('')
  const [filterType, setFilterType] = useState<'all' | 'sent' | 'received'>('all')

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await api.get('/transfers/history', {
        headers: { Authorization: `Bearer ${jwtToken}` }
      })
      setTransfers(response.data.transfers)
      setUserRole(response.data.userRole)
    } catch (err: any) {
      console.error('Failed to fetch transfer history:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredTransfers = transfers.filter((t) => {
    if (filterType === 'all') return true
    if (filterType === 'sent') return t.seller.name === user?.name
    if (filterType === 'received') return t.buyer.name === user?.name
    return true
  })

  const getSepolia = (txHash: string) => {
    return `https://sepolia.etherscan.io/tx/${txHash}`
  }

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-100">
        <div className="text-gray-500">Loading transfer history...</div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <History className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">Transfer History</h2>
        </div>
        <p className="text-gray-500 text-sm">
          {userRole === 'landowner' 
            ? 'View your land ownership transfer history' 
            : 'View all land ownership transfers in the system'}
        </p>
      </div>

      {/* Filter Tabs (for landowners) */}
      {userRole === 'landowner' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filterType === 'all'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Transfers
            </button>
            <button
              onClick={() => setFilterType('sent')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filterType === 'sent'
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Sent
            </button>
            <button
              onClick={() => setFilterType('received')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filterType === 'received'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Received
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-1">
            <History className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Total Transfers</span>
          </div>
          <p className="text-3xl font-bold text-green-900">{filteredTransfers.length}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-1">
            <Building2 className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Unique Properties</span>
          </div>
          <p className="text-3xl font-bold text-blue-900">
            {new Set(filteredTransfers.map(t => t.landId)).size}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-1">
            <Users className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Unique Users</span>
          </div>
          <p className="text-3xl font-bold text-purple-900">
            {new Set([...filteredTransfers.map(t => t.seller.email), ...filteredTransfers.map(t => t.buyer.email)]).size}
          </p>
        </div>
      </div>

      {/* Transfer List */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {filteredTransfers.length === 0 ? (
          <div className="p-12 text-center">
            <History className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-1">No transfer history found</p>
            <p className="text-gray-400 text-sm">
              {filterType === 'all' ? 'Completed transfers will appear here' : `No ${filterType} transfers found`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Property
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    From
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    To
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Blockchain
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTransfers.map((transfer) => (
                  <tr key={transfer.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">{transfer.land.titleNumber}</p>
                        <p className="text-sm text-gray-500">{transfer.land.location}</p>
                        <p className="text-xs text-gray-400">{transfer.land.size} acres</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{transfer.seller.name}</p>
                        <p className="text-xs text-gray-500">{transfer.seller.email}</p>
                        {transfer.seller.walletAddress && (
                          <p className="text-xs text-gray-400 font-mono">
                            {transfer.seller.walletAddress.slice(0, 6)}...{transfer.seller.walletAddress.slice(-4)}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{transfer.buyer.name}</p>
                        <p className="text-xs text-gray-500">{transfer.buyer.email}</p>
                        {transfer.buyer.walletAddress && (
                          <p className="text-xs text-gray-400 font-mono">
                            {transfer.buyer.walletAddress.slice(0, 6)}...{transfer.buyer.walletAddress.slice(-4)}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">
                        {new Date(transfer.transactionDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(transfer.transactionDate), { addSuffix: true })}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {transfer.txHash ? (
                        <a
                          href={getSepolia(transfer.txHash)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          View on Etherscan
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-gray-400">No tx hash</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
