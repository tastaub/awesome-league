import { Avatar } from './Avatar'
import type { LeagueMember } from '../types'
import { INITIAL_BUDGET } from '../types'

interface MemberCardProps {
  member: LeagueMember
}

export function MemberCard({ member }: MemberCardProps) {
  const getBudgetColor = (budget: number) => {
    if (budget < INITIAL_BUDGET) return 'bg-red-100 text-red-700'
    if (budget > INITIAL_BUDGET) return 'bg-green-100 text-green-700'
    return 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 text-center hover:shadow-md transition-shadow">
      <div className="flex flex-col items-center space-y-2">
        <Avatar src={member.avatar} alt={member.teamName} size="lg" />
        <div className="w-full">
          <h3 className="text-sm font-bold text-gray-900 truncate w-full" title={member.teamName}>{member.teamName}</h3>
          <p className="text-xs text-gray-500 truncate w-full" title={`@${member.name}`}>@{member.name}</p>
        </div>
        <div className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-bold ${getBudgetColor(member.budget)}`}>
          ${member.budget.toFixed(2)}
        </div>
      </div>
    </div>
  )
}