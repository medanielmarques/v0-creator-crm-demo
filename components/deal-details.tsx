"use client"

import type { Deal } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Mail, Calendar, DollarSign, FileText, Bell, CheckCircle2, Package, Clock } from "lucide-react"

interface DealDetailsProps {
  deal: Deal | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onToggleChecklistItem: (dealId: string, itemId: string) => void
  onGenerateProposal: (deal: Deal) => void
}

export function DealDetails({ deal, open, onOpenChange, onToggleChecklistItem, onGenerateProposal }: DealDetailsProps) {
  if (!deal) return null

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: currency,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const completedTasks = deal.checklist.filter((item) => item.completed).length
  const totalTasks = deal.checklist.length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl mb-2">{deal.brandName}</DialogTitle>
              <Badge variant="secondary">{deal.type}</Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Left Column - Brand Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Information
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium">{deal.contactName}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Email:</span>
                  <p className="font-medium">{deal.contactEmail}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Deal Value
              </h3>
              <p className="text-2xl font-bold">{formatCurrency(deal.value, deal.currency)}</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Timeline
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Deadline:</span>
                  <p className="font-medium">{formatDate(deal.deadline)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Duration:</span>
                  <p className="font-medium">{deal.timeline}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Deliverables
              </h3>
              <ul className="space-y-2">
                {deal.deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Actions & Checklist */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Button
                  className="w-full justify-start bg-transparent"
                  variant="outline"
                  onClick={() => onGenerateProposal(deal)}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Proposal
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Send Reminder
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark Complete
                </Button>
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Checklist
                </h3>
                <span className="text-sm text-muted-foreground">
                  {completedTasks}/{totalTasks}
                </span>
              </div>
              <div className="space-y-3">
                {deal.checklist.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <Checkbox
                      id={item.id}
                      checked={item.completed}
                      onCheckedChange={() => onToggleChecklistItem(deal.id, item.id)}
                      className="mt-0.5"
                    />
                    <label
                      htmlFor={item.id}
                      className={`text-sm cursor-pointer flex-1 ${
                        item.completed ? "line-through text-muted-foreground" : ""
                      }`}
                    >
                      {item.task}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {deal.notes && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Notes</h3>
                  <p className="text-sm text-muted-foreground">{deal.notes}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
