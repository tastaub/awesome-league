import { useRef } from 'react'
import type { LeagueMember, Trade } from './types'
import { INITIAL_BUDGET } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { downloadData, validateImportData } from './utils/dataManager'
import { Header } from './components/Header'
import { MemberGrid } from './components/MemberGrid'
import { TradeForm } from './components/TradeForm'
import { TradeHistory } from './components/TradeHistory'

const INITIAL_LEAGUE_MEMBERS: LeagueMember[] = [
  { 
    id: '444299126897635328', 
    name: 'bdorman10', 
    teamName: 'Ashton Powers, Yeah Baby!',
    avatar: 'https://sleepercdn.com/avatars/thumbs/b987f66667023baafadeb2051a35b7c1',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '466852808444866560', 
    name: 'Ramzo0212', 
    teamName: 'Ramzo Rampage',
    avatar: 'https://sleepercdn.com/uploads/7961ad11799b6f438849889cddbbc089.jpg',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '500793298261110784', 
    name: 'AltJ', 
    teamName: 'Mantis Toboggan',
    avatar: 'https://sleepercdn.com/avatars/thumbs/f3135d2a02b733e04b1f0da0e6500ee9',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '594928762747936768', 
    name: 'staubin', 
    teamName: 'Team Ocil',
    avatar: 'https://sleepercdn.com/uploads/f0895fb0a12a8753a9081f124583e0a5.jpg',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '635925154202992640', 
    name: 'beechb', 
    teamName: 'Reuben Drones',
    avatar: 'https://sleepercdn.com/uploads/cd7cabc156cd92f9ac028b5d51b91ae1.jpg',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '723971702660345856', 
    name: 'glevenhagen', 
    teamName: 'Triple Threat',
    avatar: 'https://sleepercdn.com/uploads/31fcb46e7cd0613721e1d995b03ed94d.jpg',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '724026732298006528', 
    name: 'MikeVerzani', 
    teamName: 'Girl Dad x2',
    avatar: 'https://sleepercdn.com/avatars/thumbs/b319fdf8b7b5b0359d3c78622ba4d70c',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '861288904756695040', 
    name: 'cdubbs19', 
    teamName: 'cdubbs19',
    avatar: 'https://sleepercdn.com/avatars/thumbs/82aec8e811b839b8ec25d7b458afd57b',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '1131981844800483328', 
    name: '5ironTony', 
    teamName: 'McCarthyism',
    avatar: 'https://sleepercdn.com/uploads/a81b9a0a6f3d9f2550bc2fe557c5e0e0.jpg',
    budget: INITIAL_BUDGET 
  },
  { 
    id: '1253505081869881344', 
    name: 'kheff23', 
    teamName: 'Little Buff Boys',
    avatar: 'https://sleepercdn.com/uploads/7e3e4e8b0b29659f60f26f5ef1d93fa2.jpg',
    budget: INITIAL_BUDGET 
  }
]

function App() {
  const [members, setMembers] = useLocalStorage<LeagueMember[]>('fantasy-members', INITIAL_LEAGUE_MEMBERS)
  const [trades, setTrades] = useLocalStorage<Trade[]>('fantasy-trades', [])
  const fileInputRef = useRef<HTMLInputElement>(null)


  const handleTrade = (fromMember: LeagueMember, toMember: LeagueMember, amount: number, description: string) => {
    const newTrade: Trade = {
      id: Date.now().toString(),
      fromMemberId: fromMember.id,
      toMemberId: toMember.id,
      amount,
      description,
      timestamp: new Date()
    }

    setTrades([...trades, newTrade])
    
    setMembers(members.map(member => {
      if (member.id === fromMember.id) {
        return { ...member, budget: member.budget - amount }
      }
      if (member.id === toMember.id) {
        return { ...member, budget: member.budget + amount }
      }
      return member
    }))
  }

  const handleExport = () => {
    downloadData(members, trades)
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        if (validateImportData(data)) {
          setMembers(data.members)
          setTrades(data.trades.map(trade => ({
            ...trade,
            timestamp: new Date(trade.timestamp)
          })))
        } else {
          alert('Invalid file format')
        }
      } catch {
        alert('Error reading file')
      }
    }
    reader.readAsText(file)
    
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setMembers(INITIAL_LEAGUE_MEMBERS)
      setTrades([])
    }
  }


  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header 
          onExport={handleExport}
          onImport={handleImport}
          onReset={handleReset}
          fileInputRef={fileInputRef}
        />
        
        <MemberGrid members={members} />
        
        <TradeForm members={members} onSubmit={handleTrade} />
        
        <TradeHistory trades={trades} members={members} />
      </div>
    </div>
  )
}

export default App
