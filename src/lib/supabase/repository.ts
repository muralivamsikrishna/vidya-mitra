"use client";

import type {
  KnowledgeGapRecord,
  LearningSession,
  SchoolNoticeRecord,
} from "@/types";
import {
  INITIAL_DEMO_GAPS,
  INITIAL_DEMO_SESSIONS,
  SAMPLE_SCHOOL_NOTICES,
} from "@/lib/data/demo-data";

const KEYS = {
  sessions: "vidya_mitra_sessions_v1",
  gaps: "vidya_mitra_gaps_v1",
  notices: "vidya_mitra_notices_v1",
} as const;

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export const localRepository = {
  getSessions(): LearningSession[] {
    return safeRead<LearningSession[]>(KEYS.sessions, INITIAL_DEMO_SESSIONS);
  },
  saveSession(session: LearningSession): LearningSession[] {
    const current = this.getSessions();
    const updated = [session, ...current.filter((s) => s.id !== session.id)].slice(0, 25);
    safeWrite(KEYS.sessions, updated);
    return updated;
  },
  clearSessions(): LearningSession[] {
    safeWrite(KEYS.sessions, []);
    return [];
  },

  getGaps(): KnowledgeGapRecord[] {
    return safeRead<KnowledgeGapRecord[]>(KEYS.gaps, INITIAL_DEMO_GAPS);
  },
  saveGap(gap: KnowledgeGapRecord): KnowledgeGapRecord[] {
    const current = this.getGaps();
    const updated = [gap, ...current.filter((g) => g.id !== gap.id)].slice(0, 40);
    safeWrite(KEYS.gaps, updated);
    return updated;
  },
  updateGapStatus(id: string, status: KnowledgeGapRecord["status"]): KnowledgeGapRecord[] {
    const updated = this.getGaps().map((g) => (g.id === id ? { ...g, status } : g));
    safeWrite(KEYS.gaps, updated);
    return updated;
  },

  getNotices(): SchoolNoticeRecord[] {
    return safeRead<SchoolNoticeRecord[]>(KEYS.notices, SAMPLE_SCHOOL_NOTICES);
  },
  saveNotice(notice: SchoolNoticeRecord): SchoolNoticeRecord[] {
    const current = this.getNotices();
    const updated = [notice, ...current.filter((n) => n.id !== notice.id)].slice(0, 20);
    safeWrite(KEYS.notices, updated);
    return updated;
  },
  toggleChecklistItem(noticeId: string, itemId: string): SchoolNoticeRecord[] {
    const updated = this.getNotices().map((n) => {
      if (n.id !== noticeId) return n;
      return {
        ...n,
        summary: {
          ...n.summary,
          actionChecklist: n.summary.actionChecklist.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        },
      };
    });
    safeWrite(KEYS.notices, updated);
    return updated;
  },
};
