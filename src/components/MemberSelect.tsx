import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { ChevronUpDownIcon, CheckIcon } from '@heroicons/react/20/solid'
import { Avatar } from './Avatar'
import type { LeagueMember } from '../types'

interface MemberSelectProps {
  members: LeagueMember[]
  selectedMember: LeagueMember | null
  onSelect: (member: LeagueMember | null) => void
  label: string
  placeholder?: string
}

export function MemberSelect({ 
  members, 
  selectedMember, 
  onSelect, 
  label, 
  placeholder = 'Select owner' 
}: MemberSelectProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <Listbox value={selectedMember} onChange={onSelect}>
        <div className="relative">
          <ListboxButton className="relative w-full cursor-default rounded-lg bg-white py-3 pl-3 pr-10 text-left border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
            {selectedMember ? (
              <div className="flex items-center">
                <Avatar src={selectedMember.avatar} alt={selectedMember.teamName} size="sm" className="mr-3" />
                <span className="block truncate">{selectedMember.teamName}</span>
              </div>
            ) : (
              <span className="block truncate text-gray-500">{placeholder}</span>
            )}
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
            </span>
          </ListboxButton>
          <ListboxOptions className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            {members.map((member) => (
              <ListboxOption
                key={member.id}
                className="relative cursor-default select-none py-2 pl-3 pr-9 hover:bg-amber-100 hover:text-amber-900"
                value={member}
              >
                {({ selected }) => (
                  <div className="flex items-center">
                    <Avatar src={member.avatar} alt={member.teamName} size="sm" className="mr-3" />
                    <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                      {member.teamName}
                    </span>
                    {selected && (
                      <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-amber-600">
                        <CheckIcon className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                )}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
    </div>
  )
}