import { useState } from 'react'
import { ArrowRightIcon } from '@heroicons/react/20/solid'
import { MemberSelect } from './MemberSelect'
import { PasswordModal } from './PasswordModal'
import type { LeagueMember } from '../types'
import { MAX_TRANSACTION_AMOUNT } from '../types'

interface TradeFormProps {
  members: LeagueMember[]
  onSubmit: (fromMember: LeagueMember, toMember: LeagueMember, amount: number, description: string) => void
}

const MIN_BUDGET = 160
const MAX_BUDGET = 240
const TRADE_PASSWORD = import.meta.env.VITE_TRADE_PASSWORD

export function TradeForm({ members, onSubmit }: TradeFormProps) {
  const [owner1, setOwner1] = useState<LeagueMember | null>(null)
  const [owner2, setOwner2] = useState<LeagueMember | null>(null)
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingTrade, setPendingTrade] = useState<{owner1: LeagueMember, owner2: LeagueMember, amount: number, description: string} | null>(null)

  const validateTrade = (): string | null => {
    if (!owner1 || !owner2) return 'Please select both owners'
    if (owner1.id === owner2.id) return 'Cannot trade with the same owner'
    
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount === 0) return 'Please enter a valid amount'
    if (Math.abs(numAmount) > MAX_TRANSACTION_AMOUNT) return `Amount cannot exceed $${MAX_TRANSACTION_AMOUNT}`
    if (!description.trim()) return 'Please enter a description'

    // Check budget limits
    const newOwner1Budget = owner1.budget - numAmount
    const newOwner2Budget = owner2.budget + numAmount

    if (newOwner1Budget < MIN_BUDGET) return `${owner1.teamName} would have less than $${MIN_BUDGET}`
    if (newOwner1Budget > MAX_BUDGET) return `${owner1.teamName} would have more than $${MAX_BUDGET}`
    if (newOwner2Budget < MIN_BUDGET) return `${owner2.teamName} would have less than $${MIN_BUDGET}`
    if (newOwner2Budget > MAX_BUDGET) return `${owner2.teamName} would have more than $${MAX_BUDGET}`

    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    const validationError = validateTrade()
    if (validationError) {
      setError(validationError)
      return
    }

    if (owner1 && owner2) {
      // Store pending trade data and show password modal
      setPendingTrade({
        owner1,
        owner2,
        amount: parseFloat(amount),
        description
      })
      setShowPasswordModal(true)
    }
  }

  const handlePasswordConfirm = (password: string) => {
    if (password !== TRADE_PASSWORD) {
      setError('Incorrect password')
      setShowPasswordModal(false)
      return
    }

    if (pendingTrade) {
      onSubmit(pendingTrade.owner1, pendingTrade.owner2, pendingTrade.amount, pendingTrade.description)
      // Reset form
      setOwner1(null)
      setOwner2(null)
      setAmount('')
      setDescription('')
      setPendingTrade(null)
    }
    setShowPasswordModal(false)
    setError('')
  }

  const handlePasswordCancel = () => {
    setShowPasswordModal(false)
    setPendingTrade(null)
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Trade</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <MemberSelect
              members={members}
              selectedMember={owner1}
              onSelect={setOwner1}
              label="Owner 1"
              placeholder="Select first owner"
            />
          </div>
          
          <div className="flex justify-center items-center pb-2 md:pb-0">
            <ArrowRightIcon className="size-5 text-gray-400 rotate-90 md:rotate-0" />
          </div>
          
          <div className="flex-1">
            <MemberSelect
              members={members}
              selectedMember={owner2}
              onSelect={setOwner2}
              label="Owner 2"
              placeholder="Select second owner"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount (max ${MAX_TRANSACTION_AMOUNT})
            </label>
            <input
              type="number"
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={-MAX_TRANSACTION_AMOUNT}
              max={MAX_TRANSACTION_AMOUNT}
              step="0.01"
              required
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              placeholder="Trade description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
        </div>


        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex justify-center md:justify-start">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium min-w-[120px]"
          >
            Submit Trade
          </button>
        </div>
      </form>
      
      <PasswordModal
        isOpen={showPasswordModal}
        onClose={handlePasswordCancel}
        onConfirm={handlePasswordConfirm}
        title="Confirm Trade"
      />
    </div>
  )
}