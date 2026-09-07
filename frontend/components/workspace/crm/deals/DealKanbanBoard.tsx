"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";

import DealKanbanColumn from "@/components/workspace/crm/deals/DealKanbanColumn";
import DealKanbanCard, {
    type KanbanDeal,
    type KanbanStage,
} from "@/components/workspace/crm/deals/DealKanbanCard";

interface DealKanbanBoardProps {
    stages: KanbanStage[];
    deals: KanbanDeal[];
}

export default function DealKanbanBoard({
    stages,
    deals: initialDeals,
}: DealKanbanBoardProps) {
    const router = useRouter();

    const [deals, setDeals] = useState<KanbanDeal[]>(initialDeals);
    const [activeDealId, setActiveDealId] = useState<string | null>(null);

    // Mouse sensor activates immediately after 6px drag.
    // Touch sensor uses 250ms delay so horizontal scrolling to browse
    // columns on mobile works smoothly without fighting card dragging.
    const sensors = useSensors(
        useSensor(MouseSensor, {
            activationConstraint: {
                distance: 6,
            },
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 250,
                tolerance: 5,
            },
        })
    );

    const activeDeal = deals.find(
        (deal) => deal.id === activeDealId
    );

    function handleDragStart(event: DragStartEvent) {
        setActiveDealId(String(event.active.id));
    }

    async function moveDealToStage(dealId: string, targetStageId: string) {
        const deal = deals.find((item) => item.id === dealId);

        if (!deal || deal.stageId === targetStageId) {
            return;
        }

        const previousStageId = deal.stageId;

        // Optimistic update
        setDeals((current) =>
            current.map((item) =>
                item.id === dealId
                    ? { ...item, stageId: targetStageId }
                    : item
            )
        );

        try {
            const response = await fetch(
                `/api/crm/deals/${dealId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        stageId: targetStageId,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Failed to move deal to the new stage."
                );
            }

            toast.success("Deal stage updated");
            router.refresh();
        } catch (error) {
            console.error("Deal stage update failed:", error);

            // Revert on failure
            setDeals((current) =>
                current.map((item) =>
                    item.id === dealId
                        ? { ...item, stageId: previousStageId }
                        : item
                )
            );

            toast.error(
                "Couldn't move the deal. Please try again."
            );
        }
    }

    async function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        setActiveDealId(null);

        if (!over) {
            return;
        }

        const dealId = String(active.id);
        const targetStageId = String(over.id);

        await moveDealToStage(dealId, targetStageId);
    }

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex gap-4 overflow-x-auto pb-4">
                {stages.map((stage) => (
                    <DealKanbanColumn
                        key={stage.id}
                        stageId={stage.id}
                        stageName={stage.name}
                        stageColor={stage.color}
                        deals={deals.filter(
                            (deal) => deal.stageId === stage.id
                        )}
                        activeDealId={activeDealId}
                        stages={stages}
                        onStageChange={moveDealToStage}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeDeal ? (
                    <DealKanbanCard
                        deal={activeDeal}
                        stages={stages}
                    />
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}