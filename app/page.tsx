"use client"

import { useState } from "react"
import type { Deal, DealStatus } from "@/lib/types"
import { mockDeals } from "@/lib/mock-data"
import { Onboarding } from "@/components/onboarding"
import { PipelineBoard } from "@/components/pipeline-board"
import { DealDetails } from "@/components/deal-details"
import { ProposalPreview } from "@/components/proposal-preview"
import { Button } from "@/components/ui/button"
import { Plus, Sparkles } from "lucide-react"

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [deals, setDeals] = useState<Deal[]>(mockDeals)
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null)
  const [showDealDetails, setShowDealDetails] = useState(false)
  const [proposalDeal, setProposalDeal] = useState<Deal | null>(null)
  const [showProposal, setShowProposal] = useState(false)

  const handleStatusChange = (dealId: string, newStatus: DealStatus) => {
    setDeals((prevDeals) => prevDeals.map((deal) => (deal.id === dealId ? { ...deal, status: newStatus } : deal)))
  }

  const handleToggleChecklistItem = (dealId: string, itemId: string) => {
    setDeals((prevDeals) =>
      prevDeals.map((deal) =>
        deal.id === dealId
          ? {
              ...deal,
              checklist: deal.checklist.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item,
              ),
            }
          : deal,
      ),
    )
  }

  const handleDealClick = (deal: Deal) => {
    setSelectedDeal(deal)
    setShowDealDetails(true)
  }

  const handleGenerateProposal = (deal: Deal) => {
    setProposalDeal(deal)
    setShowProposal(true)
    setShowDealDetails(false)
  }

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Creator CRM</h1>
                <p className="text-sm text-muted-foreground">Manage your brand deals</p>
              </div>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Deal
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Pipeline</h2>
          <p className="text-muted-foreground">Drag deals between columns to update their status</p>
        </div>

        <PipelineBoard deals={deals} onDealClick={handleDealClick} onStatusChange={handleStatusChange} />
      </main>

      {/* Deal Details Modal */}
      <DealDetails
        deal={selectedDeal}
        open={showDealDetails}
        onOpenChange={setShowDealDetails}
        onToggleChecklistItem={handleToggleChecklistItem}
        onGenerateProposal={handleGenerateProposal}
      />

      {/* Proposal Preview Modal */}
      <ProposalPreview deal={proposalDeal} open={showProposal} onOpenChange={setShowProposal} />
    </div>
  )
}
