"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { ADMIN_DEMO_METRICS } from "@/lib/data/demo-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ImpactCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Learning Sessions & Gaps Resolved */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Learning & Gap Resolution (Demo)</CardTitle>
          <CardDescription>
            Illustrative weekly student sessions compared with resolved prerequisite gaps.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ADMIN_DEMO_METRICS.weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#475569" }} />
              <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area
                type="monotone"
                dataKey="studentSessions"
                name="Student Sessions"
                stroke="#2563EB"
                fill="#2563EB"
                fillOpacity={0.14}
                strokeWidth={2.5}
              />
              <Area
                type="monotone"
                dataKey="gapsResolved"
                name="Gaps Resolved"
                stroke="#16A34A"
                fill="#16A34A"
                fillOpacity={0.16}
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Knowledge Gap Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Top Foundational Knowledge Gaps (Demo)</CardTitle>
          <CardDescription>
            Illustrative distribution of recurring prerequisite gaps flagged during sessions.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ADMIN_DEMO_METRICS.knowledgeGapCategories}
              layout="vertical"
              margin={{ left: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: "#475569" }} />
              <YAxis
                dataKey="category"
                type="category"
                width={130}
                tick={{ fontSize: 11, fill: "#14213D" }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="count"
                name="Gaps Flagged"
                fill="#14213D"
                radius={[0, 8, 8, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Language Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Language Usage Distribution (Demo)</CardTitle>
          <CardDescription>
            Illustrative split across Telugu voice/text, English, and code-switched queries.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ADMIN_DEMO_METRICS.languageDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={4}
              >
                {ADMIN_DEMO_METRICS.languageDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => `${val}%`}
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* School Notice Categories */}
      <Card>
        <CardHeader>
          <CardTitle>School Notices Simplified by Category (Demo)</CardTitle>
          <CardDescription>
            Illustrative breakdown of circulars explained for parents.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ADMIN_DEMO_METRICS.noticeTypes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="type" tick={{ fontSize: 11, fill: "#475569" }} />
              <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="count"
                name="Notices Explained"
                fill="#F4B942"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
