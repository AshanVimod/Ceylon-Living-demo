"use server";

import { refresh } from "next/cache";
import type { ActionResult } from "@/lib/action-result";
import { mockData } from "@/mocks/db";
import { requireActor, runAction } from "./action-helpers";

export async function markNotificationsReadAction(): Promise<ActionResult> {
  return runAction(async () => {
    const actor = await requireActor();
    const readAt = new Date().toISOString();
    for (const n of mockData().notifications) if (n.userId === actor.id) n.readAt ??= readAt;
    refresh();
    return { ok: true, message: "All caught up." };
  });
}
