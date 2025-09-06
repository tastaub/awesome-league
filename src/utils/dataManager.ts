import type { LeagueMember, Trade } from '../types'

export interface FantasyData {
  members: LeagueMember[]
  trades: Trade[]
  timestamp: string
}

export function exportData(members: LeagueMember[], trades: Trade[]): string {
  const data: FantasyData = {
    members,
    trades,
    timestamp: new Date().toISOString()
  }
  return JSON.stringify(data, null, 2)
}

export function downloadData(members: LeagueMember[], trades: Trade[]) {
  const dataStr = exportData(members, trades)
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
  
  const exportFileDefaultName = `fantasy-trades-${new Date().toISOString().split('T')[0]}.json`
  
  const linkElement = document.createElement('a')
  linkElement.setAttribute('href', dataUri)
  linkElement.setAttribute('download', exportFileDefaultName)
  linkElement.click()
}

export function validateImportData(data: unknown): data is FantasyData {
  if (!data || typeof data !== 'object' || data === null) {
    return false
  }
  
  const typedData = data as Record<string, unknown>
  
  return (
    'members' in typedData &&
    'trades' in typedData &&
    'timestamp' in typedData &&
    Array.isArray(typedData.members) &&
    Array.isArray(typedData.trades) &&
    typeof typedData.timestamp === 'string'
  )
}