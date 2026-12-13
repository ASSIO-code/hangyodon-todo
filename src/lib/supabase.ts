import { createClient } from "@supabase/supabase-js";
import { Category, GameProfile, Todo } from "@/types/todo";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

export interface TodoRow {
  id: string;
  user_id: string;
  text: string;
  category: string;
  important: boolean;
  completed: boolean;
  created_at: string;
  inserted_at?: string;
}

export interface GameProfileRow {
  user_id: string;
  xp: number;
  pearls: number;
  total_completed: number;
  combo: number;
  last_completed_date: string;
  owned_items: string[];
  equipped_head: string | null;
  equipped_face: string | null;
  equipped_hand: string | null;
  claimed_quests: string[];
  quest_date: string;
  snacks_fed: number;
  daily_completed_count: number;
  daily_date: string;
}

export function rowToTodo(row: TodoRow): Todo {
  return {
    id: row.id,
    text: row.text,
    category: row.category as Category,
    important: row.important,
    completed: row.completed,
    createdAt: row.created_at,
  };
}

export function rowToProfile(row: GameProfileRow): GameProfile {
  return {
    xp: row.xp,
    pearls: row.pearls,
    totalCompleted: row.total_completed,
    combo: row.combo,
    lastCompletedDate: row.last_completed_date,
    ownedItems: row.owned_items ?? [],
    equippedHead: row.equipped_head,
    equippedFace: row.equipped_face,
    equippedHand: row.equipped_hand,
    claimedQuests: row.claimed_quests ?? [],
    questDate: row.quest_date,
    snacksFed: row.snacks_fed,
    dailyCompletedCount: row.daily_completed_count,
    dailyDate: row.daily_date,
  };
}

export function profileToRow(
  userId: string,
  profile: GameProfile
): GameProfileRow {
  return {
    user_id: userId,
    xp: profile.xp,
    pearls: profile.pearls,
    total_completed: profile.totalCompleted,
    combo: profile.combo,
    last_completed_date: profile.lastCompletedDate,
    owned_items: profile.ownedItems,
    equipped_head: profile.equippedHead,
    equipped_face: profile.equippedFace,
    equipped_hand: profile.equippedHand,
    claimed_quests: profile.claimedQuests,
    quest_date: profile.questDate,
    snacks_fed: profile.snacksFed,
    daily_completed_count: profile.dailyCompletedCount ?? 0,
    daily_date: profile.dailyDate ?? "",
  };
}
