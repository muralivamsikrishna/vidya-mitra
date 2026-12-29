"use client";

import React from "react";
import {
  Users,
  BookOpen,
  AlertTriangle,
  FileText,
  Info,
  Building2,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImpactCharts } from "@/components/analytics/impact-charts";
import { ADMIN_DEMO_METRICS } from "@/lib/data/demo-data";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";

const ICON_MAP = {
  students: Users,
  sessions: BookOpen,
  gaps: AlertTriangle,
  notices: FileText,
} as const;

const ACCENT_MAP = {
  blue: "bg-blue-50 text-[#2563EB]",
  navy: "bg-slate-100 text-[#14213D]",
  green: "bg-emerald-50 text-[#16A34A]",
  amber: "bg-amber-50 text-amber-700",
} as const;

export default function AdminDashboardPage() {
  const { language } = useApp();
  const t = getCopy(language);

  return (
    <DashboardShell
      title={t.admin.title}
      subtitle={t.admin.subtitle}
      actions={<Badge variant="amber">Demonstration Data</Badge>}
    >
      <div className="space-y-6">
        {/* Explicit Demo Data Disclosure Banner */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm text-amber-950 flex items-start gap-3">
          <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">{t.admin.demoWarning}</p>
            <p className="text-xs text-amber-900/80 mt-0.5">
              These illustrative figures show the types of insights teachers and AP School Education administrators can monitor once deployed across schools.
            </p>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMIN_DEMO_METRICS.summaryCards.map((card) => {
            const Icon = ICON_MAP[card.id as keyof typeof ICON_MAP];
            const accent = ACCENT_MAP[card.accent as keyof typeof ACCENT_MAP];
            return (
              <Card key={card.id}>
                <CardContent className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {card.label}
                    </p>
                    <p className="text-2xl font-extrabold text-[#14213D] mt-1">
                      {card.value}
                    </p>
                    <p className="text-[11px] font-medium text-[#16A34A] mt-1">
                      {card.change}
                    </p>
                  </div>
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <ImpactCharts />

        {/* District Pilot Readiness Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#2563EB]" />
              Sample AP District Engagement (Illustrative Demo Data)
            </CardTitle>
            <CardDescription>
              Example breakdown illustrating how voice-first Telugu adoption supports families across districts.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-3 pr-4 font-semibold">District (Demo)</th>
                  <th className="py-3 px-4 font-semibold">Schools</th>
                  <th className="py-3 px-4 font-semibold">Active Parents</th>
                  <th className="py-3 pl-4 font-semibold">Voice Interaction Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ADMIN_DEMO_METRICS.districtReadiness.map((row) => (
                  <tr key={row.district}>
                    <td className="py-3 pr-4 font-bold text-[#14213D]">
                      {row.district}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.schools}</td>
                    <td className="py-3 px-4 text-slate-600">{row.parentsActive}</td>
                    <td className="py-3 pl-4">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-28 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#2563EB]"
                            style={{ width: `${row.voiceUsagePct}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-[#14213D]">
                          {row.voiceUsagePct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
