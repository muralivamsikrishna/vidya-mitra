"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ArrowDown,
  CircleDot,
} from "lucide-react";
import type { ConceptStatus, PrerequisiteNode } from "@/types";
import { cn } from "@/lib/utils";

function statusMeta(status: ConceptStatus) {
  switch (status) {
    case "verified":
      return {
        label: "Verified",
        icon: CheckCircle2,
        cardClass: "border-emerald-300 bg-emerald-50/70",
        badgeClass: "bg-emerald-100 text-emerald-800",
        iconColor: "text-[#16A34A]",
      };
    case "gap_detected":
      return {
        label: "Gap Detected",
        icon: AlertTriangle,
        cardClass: "border-amber-300 bg-amber-50/80",
        badgeClass: "bg-amber-200 text-amber-900",
        iconColor: "text-amber-700",
      };
    case "partial":
      return {
        label: "Partial",
        icon: CircleDot,
        cardClass: "border-blue-300 bg-blue-50/70",
        badgeClass: "bg-blue-100 text-[#2563EB]",
        iconColor: "text-[#2563EB]",
      };
    case "unassessed":
    default:
      return {
        label: "Not yet checked",
        icon: HelpCircle,
        cardClass: "border-slate-200 bg-white",
        badgeClass: "bg-slate-100 text-slate-600",
        iconColor: "text-slate-400",
      };
  }
}

export function PrerequisiteMap({
  nodes,
  activeConceptId,
}: {
  nodes: PrerequisiteNode[];
  activeConceptId?: string;
}) {
  return (
    <div className="space-y-2">
      {nodes.map((node, index) => {
        const meta = statusMeta(node.status);
        const Icon = meta.icon;
        const isCurrentCheck = node.id === activeConceptId;

        return (
          <div key={node.id} className="flex flex-col items-stretch">
            <div
              className={cn(
                "rounded-xl border p-3.5 transition-all",
                meta.cardClass,
                isCurrentCheck && node.status === "unassessed"
                  ? "ring-2 ring-[#2563EB]/30 border-[#2563EB]"
                  : ""
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", meta.iconColor)} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#14213D]">
                        {node.concept}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        {node.level}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {node.description}
                    </p>
                    {node.evidenceNote && (
                      <p className="mt-1.5 text-[11px] font-medium text-[#14213D] bg-white/70 rounded-lg px-2 py-1 border border-slate-200/70">
                        {node.evidenceNote}
                      </p>
                    )}
                  </div>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                    meta.badgeClass
                  )}
                >
                  {meta.label}
                </span>
              </div>
            </div>
            {index < nodes.length - 1 && (
              <div className="flex justify-center py-1 text-slate-300">
                <ArrowDown className="h-4 w-4" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
