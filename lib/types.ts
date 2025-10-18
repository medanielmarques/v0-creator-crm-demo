export type DealStatus = "lead" | "proposal" | "approved" | "in-progress" | "paid"

export type DealType =
  | "Sponsored Post"
  | "Video Integration"
  | "Brand Ambassador"
  | "Product Review"
  | "Event Coverage"
  | "Content Series"

export interface ChecklistItem {
  id: string
  task: string
  completed: boolean
}

export interface Deal {
  id: string
  brandName: string
  contactName: string
  contactEmail: string
  value: number
  currency: string
  type: DealType
  deadline: string
  status: DealStatus
  checklist: ChecklistItem[]
  deliverables: string[]
  timeline: string
  notes?: string
}
