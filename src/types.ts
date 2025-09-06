export interface LeagueMember {
  id: string;
  name: string;
  teamName: string;
  avatar: string;
  budget: number;
}

export interface Trade {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  amount: number;
  description: string;
  timestamp: Date;
}

export const INITIAL_BUDGET = 200;
export const MAX_TRANSACTION_AMOUNT = 40;