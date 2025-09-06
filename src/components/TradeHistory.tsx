import { ArrowRightIcon } from '@heroicons/react/20/solid'
import { Avatar } from './Avatar'
import type { LeagueMember, Trade } from '../types'

interface TradeHistoryProps {
  trades: Trade[]
  members: LeagueMember[]
}

export function TradeHistory({ trades, members }: TradeHistoryProps) {
  const getMemberById = (id: string) => members.find(m => m.id === id)

  if (trades.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Trade History</h2>
        <p className="text-gray-500 text-center py-8">No trades recorded yet</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Trade History</h2>
      
      <div className="space-y-3">
        {trades.map(trade => {
          const fromMember = getMemberById(trade.fromMemberId)
          const toMember = getMemberById(trade.toMemberId)
          
          return (
            <div key={trade.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                <div className="flex items-center min-w-0">
                  <Avatar src={fromMember?.avatar || ''} alt={fromMember?.teamName || ''} size="sm" className="mr-2" />
                  <span className="font-medium text-sm truncate">{fromMember?.teamName}</span>
                </div>
                
                <ArrowRightIcon className="size-5 text-gray-400 flex-shrink-0" />
                
                <div className="flex items-center min-w-0">
                  <Avatar src={toMember?.avatar || ''} alt={toMember?.teamName || ''} size="sm" className="mr-2" />
                  <span className="font-medium text-sm truncate">{toMember?.teamName}</span>
                </div>
                
                <span className={`font-bold px-2 py-1 rounded text-white text-xs ${trade.amount > 0 ? 'bg-green-600' : 'bg-red-600'}`}>
                  ${Math.abs(trade.amount).toFixed(2)}
                </span>
              </div>
              
              <div className="text-xs text-gray-600">
                <div className="font-medium">{trade.description}</div>
                <div>{trade.timestamp.toLocaleString()}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}