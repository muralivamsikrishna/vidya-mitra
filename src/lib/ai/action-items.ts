import type { NoticeChecklistItem } from "@/types";

export function normalizeActionChecklist(
  items: Array<{
    id?: string;
    task: string;
    completed?: boolean;
    priority?: "high" | "medium" | "low";
    dueBy?: string;
  }>
): NoticeChecklistItem[] {
  return items
    .filter((item) => item && typeof item.task === "string" && item.task.trim().length > 0)
    .slice(0, 12)
    .map((item, idx) => ({
      id: item.id || `chk-${idx + 1}`,
      task: item.task.trim(),
      completed: Boolean(item.completed),
      priority:
        item.priority === "high" || item.priority === "medium" || item.priority === "low"
          ? item.priority
          : "medium",
      dueBy: item.dueBy?.trim() || undefined,
    }));
}
