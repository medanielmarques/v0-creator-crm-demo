"use client"

import type { Deal } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Download, CheckCircle2 } from "lucide-react"

interface ProposalPreviewProps {
  deal: Deal | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProposalPreview({ deal, open, onOpenChange }: ProposalPreviewProps) {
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Proposal Preview</DialogTitle>
            <Button size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export as PDF
            </Button>
          </div>
        </DialogHeader>

        {/* PDF-style document */}
        <div className="bg-white text-gray-900 p-8 md:p-12 rounded-lg shadow-2xl space-y-8 my-4">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">Partnership Proposal</h1>
            <p className="text-gray-600">Prepared for {deal.brandName}</p>
            <p className="text-sm text-gray-500">
              {new Date().toLocaleDateString("pt-BR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <Separator className="bg-gray-200" />

          {/* Introduction */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              Thank you for considering this partnership opportunity. I'm excited to collaborate with {deal.brandName}{" "}
              to create authentic, engaging content that resonates with my audience and aligns with your brand values.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With a dedicated following and proven track record in creating high-quality content, I'm confident this
              partnership will deliver meaningful results for your brand.
            </p>
          </div>

          <Separator className="bg-gray-200" />

          {/* Deliverables */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">Deliverables</h2>
            <p className="text-gray-700">This {deal.type.toLowerCase()} includes the following deliverables:</p>
            <ul className="space-y-3">
              {deal.deliverables.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator className="bg-gray-200" />

          {/* Investment */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">Investment</h2>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">{formatCurrency(deal.value, deal.currency)}</span>
              </div>
              <p className="text-gray-600 mt-2">Total project investment</p>
            </div>
          </div>

          <Separator className="bg-gray-200" />

          {/* Timeline & Rights */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Timeline</h2>
              <div className="space-y-2 text-gray-700">
                <div>
                  <span className="font-medium">Project Duration:</span>
                  <p>{deal.timeline}</p>
                </div>
                <div>
                  <span className="font-medium">Completion Date:</span>
                  <p>{formatDate(deal.deadline)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Usage Rights</h2>
              <p className="text-gray-700 leading-relaxed">
                Content usage rights included for 12 months from publication date. Extended rights available upon
                request.
              </p>
            </div>
          </div>

          <Separator className="bg-gray-200" />

          {/* Next Steps */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">Next Steps</h2>
            <ol className="space-y-2 text-gray-700 list-decimal list-inside">
              <li>Review and approve this proposal</li>
              <li>Sign partnership agreement</li>
              <li>Kickoff meeting to align on creative direction</li>
              <li>Content creation and review process</li>
              <li>Publication and performance tracking</li>
            </ol>
          </div>

          {/* Footer */}
          <div className="pt-8 text-center text-sm text-gray-500">
            <p>Thank you for your consideration. I look forward to working together!</p>
            <p className="mt-2">Questions? Contact: {deal.contactEmail}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
