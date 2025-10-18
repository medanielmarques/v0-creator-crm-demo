"use client"

import { useState } from "react"
import type { Deal, DealStatus } from "@/lib/types"
import { DealCard } from "./deal-card"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"

interface PipelineBoardProps {
  deals: Deal[]
  onDealClick: (deal: Deal) => void
  onStatusChange: (dealId: string, newStatus: DealStatus) => void
}

const columns: { id: DealStatus; label: string; color: string }[] = [
  { id: "lead", label: "Leads", color: "bg-blue-500/10 text-blue-700 dark:text-blue-400" },
  { id: "proposal", label: "Proposal Sent", color: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
  { id: "approved", label: "Approved", color: "bg-green-500/10 text-green-700 dark:text-green-400" },
  { id: "in-progress", label: "In Progress", color: "bg-purple-500/10 text-purple-700 dark:text-purple-400" },
  { id: "paid", label: "Paid", color: "bg-gray-500/10 text-gray-700 dark:text-gray-400" },
]

export function PipelineBoard({ deals, onDealClick, onStatusChange }: PipelineBoardProps) {
  const [activeDeal, setActiveDeal] = useState<Deal | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  )

  const handleDragStart = (event: DragStartEvent) => {
    const deal = deals.find((d) => d.id === event.active.id)
    setActiveDeal(deal || null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveDeal(null)

    if (!over) return

    const dealId = active.id as string
    const newStatus = over.id as DealStatus

    // Check if dropped over a column
    if (columns.some((col) => col.id === newStatus)) {
      onStatusChange(dealId, newStatus)
    }
  }

  const getDealsByStatus = (status: DealStatus) => {
    return deals.filter((deal) => deal.status === status)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {columns.map((column) => {
          const columnDeals = getDealsByStatus(column.id)
          return (
            <SortableContext
              key={column.id}
              id={column.id}
              items={columnDeals.map((d) => d.id)}
              strategy={verticalListSortingStrategy}
            >
              <Card className="p-4 bg-muted/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm">{column.label}</h3>
                  <Badge variant="secondary" className={column.color}>
                    {columnDeals.length}
                  </Badge>
                </div>
                <div className="space-y-3 min-h-[200px]">
                  {columnDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} onClick={() => onDealClick(deal)} />
                  ))}
                </div>
              </Card>
            </SortableContext>
          )
        })}
      </div>

      <DragOverlay>
        {activeDeal ? (
          <Card className="p-4 opacity-90 rotate-3 shadow-xl">
            <div className="space-y-2">
              <h3 className="font-semibold">{activeDeal.brandName}</h3>
              <Badge variant="secondary">{activeDeal.type}</Badge>
            </div>
          </Card>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
