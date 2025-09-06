import { MemberCard } from './MemberCard'
import type { LeagueMember } from '../types'

interface MemberGridProps {
  members: LeagueMember[]
}

export function MemberGrid({ members }: MemberGridProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col gap-4">
        <div className="flex justify-center gap-4">
          {members.slice(0, 5).map(member => (
            <div key={member.id} className="w-48">
              <MemberCard member={member} />
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4">
          {members.slice(5, 10).map(member => (
            <div key={member.id} className="w-48">
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}