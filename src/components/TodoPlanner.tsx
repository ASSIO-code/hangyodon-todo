"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ACCESSORY_ITEMS,
  ACHIEVEMENTS,
  CATEGORIES,
  Category,
  DAILY_QUESTS,
  GameProfile,
  LEVEL_TITLES,
  PET_REACTIONS,
  SNACK_ITEMS,
  Todo,
} from "@/types/todo";
import {
  GameProfileRow,
  profileToRow,
  rowToProfile,
  rowToTodo,
  supabase,
  TodoRow,
} from "@/lib/supabase";
import { AccessoryPreview, HangyodonAvatar } from "./HangyodonAvatar";
import {
  CheckIcon,
  EditIcon,
  FishIcon,
  ListIcon,
  PearlIcon,
  PlusIcon,
  ShopIcon,
  StarIcon,
  TrashIcon,
  TrophyIcon,
} from "./Icons";

type TabType = "todos" | "shop" | "quests";
type FilterType = "전체" | Category;

function getTodayString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function createInitialProfile(today: string): GameProfile {
  return {
    xp: 0,
    pearls: 30,
    totalCompleted: 0,
    combo: 0,
    lastCompletedDate: "",
    ownedItems: [],
    equippedHead: null,
    equippedFace: null,
    equippedHand: null,
    claimedQuests: [],
    questDate: today,
    snacksFed: 0,
    dailyCompletedCount: 0,
    dailyDate: today,
  };
}

export function TodoPlanner() {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [profile, setProfile] = useState<GameProfile>(() =>
    createInitialProfile(getTodayString())
  );

  const [activeTab, setActiveTab] = useState<TabType>("todos");
  const [filter, setFilter] = useState<FilterType>("전체");
  const [newText, setNewText] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("일상");
  const [newImportant, setNewImportant] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [speech, setSpeech] = useState("오늘도 차분하게 해보자!");

  useEffect(() => {
    let active = true;

    async function initSupabaseData() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        let uid = session?.user?.id ?? null;
        if (!uid) {
          const { data: anonData, error: anonError } =
            await supabase.auth.signInAnonymously();
          if (anonError) {
            console.error("Anonymous sign-in failed:", anonError);
            return;
          }
          uid = anonData.user?.id ?? null;
        }

        if (!uid || !active) return;
        setUserId(uid);

        const todayStr = getTodayString();

        const [todosRes, profileRes] = await Promise.all([
          supabase
            .from("todos")
            .select("*")
            .eq("user_id", uid)
            .order("inserted_at", { ascending: false }),
          supabase
            .from("game_profiles")
            .select("*")
            .eq("user_id", uid)
            .maybeSingle(),
        ]);

        if (!active) return;

        if (todosRes.data) {
          setTodos((todosRes.data as TodoRow[]).map(rowToTodo));
        }

        if (profileRes.data) {
          const loaded = rowToProfile(profileRes.data as GameProfileRow);
          let needsSync = false;
          if (loaded.questDate !== todayStr) {
            loaded.questDate = todayStr;
            loaded.claimedQuests = [];
            needsSync = true;
          }
          if (loaded.lastCompletedDate !== todayStr) {
            loaded.combo = 0;
            needsSync = true;
          }
          if (loaded.dailyDate !== todayStr) {
            loaded.dailyDate = todayStr;
            loaded.dailyCompletedCount = 0;
            needsSync = true;
          }
          setProfile(loaded);
          if (needsSync) {
            await supabase
              .from("game_profiles")
              .upsert(profileToRow(uid, loaded));
          }
        } else {
          const initial = createInitialProfile(todayStr);
          setProfile(initial);
          await supabase
            .from("game_profiles")
            .insert(profileToRow(uid, initial));
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    initSupabaseData();
    return () => {
      active = false;
    };
  }, []);

  function syncProfile(nextProfile: GameProfile) {
    setProfile(nextProfile);
    if (!userId) return;
    supabase
      .from("game_profiles")
      .upsert(profileToRow(userId, nextProfile))
      .then(({ error }) => {
        if (error) console.error("Failed to sync profile:", error);
      });
  }

  const today = getTodayString();
  const level = Math.min(10, Math.floor(profile.xp / 100) + 1);
  const levelTitle = LEVEL_TITLES[level - 1] ?? LEVEL_TITLES[0];
  const xpInLevel = level >= 10 ? 100 : profile.xp % 100;

  const todayTodos = useMemo(
    () => todos.filter((t) => t.createdAt === today),
    [todos, today]
  );
  const todayUncompletedCount = useMemo(
    () => todayTodos.filter((t) => !t.completed).length,
    [todayTodos]
  );
  const dailyCompletedCount = profile.dailyCompletedCount ?? 0;
  const dailyTotalCount = dailyCompletedCount + todayUncompletedCount;
  const completionRate =
    dailyTotalCount === 0
      ? 0
      : Math.min(100, Math.round((dailyCompletedCount / dailyTotalCount) * 100));

  const filteredTodos = useMemo(() => {
    if (filter === "전체") return todos;
    return todos.filter((t) => t.category === filter);
  }, [todos, filter]);

  function handlePet() {
    const idx = Math.floor(Math.random() * PET_REACTIONS.length);
    setSpeech(PET_REACTIONS[idx]);
  }

  function handleAddTodo(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;

    const item: Todo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      category: newCategory,
      important: newImportant,
      completed: false,
      createdAt: today,
    };

    setTodos((prev) => [item, ...prev]);
    setNewText("");
    setNewImportant(false);
    setSpeech("새로운 목표가 생겼네!");

    if (userId) {
      supabase
        .from("todos")
        .insert({
          id: item.id,
          user_id: userId,
          text: item.text,
          category: item.category,
          important: item.important,
          completed: item.completed,
          created_at: item.createdAt,
        })
        .then(({ error }) => {
          if (error) console.error("Failed to insert todo:", error);
        });
    }
  }

  function handleToggleTodo(id: string) {
    const target = todos.find((t) => t.id === id);
    if (!target) return;

    const nextCompleted = !target.completed;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
    );

    if (userId) {
      supabase
        .from("todos")
        .update({ completed: nextCompleted })
        .eq("id", id)
        .eq("user_id", userId)
        .then(({ error }) => {
          if (error) console.error("Failed to update todo:", error);
        });
    }

    if (nextCompleted) {
      const prevLevel = Math.min(10, Math.floor(profile.xp / 100) + 1);
      const nextCombo =
        profile.lastCompletedDate === today ? profile.combo + 1 : 1;
      const comboBonus = Math.min(15, (nextCombo - 1) * 3);
      const baseXp = target.important ? 30 : 20;
      const basePearls = target.important ? 15 : 10;

      const nextXp = profile.xp + baseXp;
      const nextLevel = Math.min(10, Math.floor(nextXp / 100) + 1);
      const levelUpBonus = nextLevel > prevLevel ? 30 : 0;

      syncProfile({
        ...profile,
        xp: nextXp,
        pearls: profile.pearls + basePearls + comboBonus + levelUpBonus,
        totalCompleted: profile.totalCompleted + 1,
        combo: nextCombo,
        lastCompletedDate: today,
        dailyCompletedCount: (profile.dailyCompletedCount ?? 0) + 1,
        dailyDate: today,
      });

      if (nextLevel > prevLevel) {
        setSpeech(`Lv.${nextLevel} 달성! 진주 30개 보너스!`);
      } else {
        setSpeech(`잘했어! +${baseXp} XP 획득`);
      }
    } else {
      syncProfile({
        ...profile,
        dailyCompletedCount: Math.max(0, (profile.dailyCompletedCount ?? 0) - 1),
      });
    }
  }

  function handleDeleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    if (userId) {
      supabase
        .from("todos")
        .delete()
        .eq("id", id)
        .eq("user_id", userId)
        .then(({ error }) => {
          if (error) console.error("Failed to delete todo:", error);
        });
    }
  }

  const hasUncompletedInFilter = useMemo(
    () => filteredTodos.some((t) => !t.completed),
    [filteredTodos]
  );

  const hasCompletedInFilter = useMemo(
    () => filteredTodos.some((t) => t.completed),
    [filteredTodos]
  );

  function handleSelectAll() {
    const targets = filteredTodos.filter((t) => !t.completed);
    if (targets.length === 0) return;

    const targetIds = new Set(targets.map((t) => t.id));
    setTodos((prev) =>
      prev.map((t) => (targetIds.has(t.id) ? { ...t, completed: true } : t))
    );

    if (userId) {
      supabase
        .from("todos")
        .update({ completed: true })
        .in("id", Array.from(targetIds))
        .eq("user_id", userId)
        .then(({ error }) => {
          if (error) console.error("Failed to bulk update todos:", error);
        });
    }

    const prevLevel = Math.min(10, Math.floor(profile.xp / 100) + 1);
    let gainedXp = 0;
    let gainedPearls = 0;
    let currentCombo = profile.lastCompletedDate === today ? profile.combo : 0;

    for (const item of targets) {
      currentCombo += 1;
      const comboBonus = Math.min(15, (currentCombo - 1) * 3);
      gainedXp += item.important ? 30 : 20;
      gainedPearls += (item.important ? 15 : 10) + comboBonus;
    }

    const nextXp = profile.xp + gainedXp;
    const nextLevel = Math.min(10, Math.floor(nextXp / 100) + 1);
    const levelUpBonus = nextLevel > prevLevel ? 30 : 0;

    syncProfile({
      ...profile,
      xp: nextXp,
      pearls: profile.pearls + gainedPearls + levelUpBonus,
      totalCompleted: profile.totalCompleted + targets.length,
      combo: currentCombo,
      lastCompletedDate: today,
      dailyCompletedCount: (profile.dailyCompletedCount ?? 0) + targets.length,
      dailyDate: today,
    });

    if (nextLevel > prevLevel) {
      setSpeech(`Lv.${nextLevel} 달성! 진주 30개 보너스!`);
    } else {
      setSpeech(`${targets.length}개 모두 완료! +${gainedXp} XP`);
    }
  }

  function handleDeleteCompleted() {
    const completedIds = new Set(
      filteredTodos.filter((t) => t.completed).map((t) => t.id)
    );
    if (completedIds.size === 0) return;

    setTodos((prev) => prev.filter((t) => !completedIds.has(t.id)));
    setSpeech(`완료된 ${completedIds.size}개 항목을 정리했어.`);
    if (userId) {
      supabase
        .from("todos")
        .delete()
        .in("id", Array.from(completedIds))
        .eq("user_id", userId)
        .then(({ error }) => {
          if (error) console.error("Failed to delete completed todos:", error);
        });
    }
  }

  function handleStartEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  function handleSaveEdit(id: string) {
    const trimmed = editingText.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
    setEditingId(null);
    if (userId) {
      supabase
        .from("todos")
        .update({ text: trimmed })
        .eq("id", id)
        .eq("user_id", userId)
        .then(({ error }) => {
          if (error) console.error("Failed to edit todo:", error);
        });
    }
  }

  function handleBuySnack(snackId: string) {
    const snack = SNACK_ITEMS.find((s) => s.id === snackId);
    if (!snack || profile.pearls < snack.cost) return;

    const prevLevel = Math.min(10, Math.floor(profile.xp / 100) + 1);
    const nextXp = profile.xp + snack.xpGain;
    const nextLevel = Math.min(10, Math.floor(nextXp / 100) + 1);
    const levelUpBonus = nextLevel > prevLevel ? 30 : 0;

    syncProfile({
      ...profile,
      pearls: profile.pearls - snack.cost + levelUpBonus,
      xp: nextXp,
      snacksFed: profile.snacksFed + 1,
    });
    setSpeech(snack.reaction);
  }

  function handleAccessoryAction(itemId: string) {
    const item = ACCESSORY_ITEMS.find((a) => a.id === itemId);
    if (!item) return;

    const isOwned = profile.ownedItems.includes(item.id);
    if (!isOwned) {
      if (profile.pearls < item.cost) return;
      syncProfile({
        ...profile,
        pearls: profile.pearls - item.cost,
        ownedItems: [...profile.ownedItems, item.id],
        equippedHead: item.slot === "head" ? item.id : profile.equippedHead,
        equippedFace: item.slot === "face" ? item.id : profile.equippedFace,
        equippedHand: item.slot === "hand" ? item.id : profile.equippedHand,
      });
      setSpeech(`${item.name} 장착 완료!`);
      return;
    }

    if (item.slot === "head") {
      syncProfile({
        ...profile,
        equippedHead: profile.equippedHead === item.id ? null : item.id,
      });
    } else if (item.slot === "face") {
      syncProfile({
        ...profile,
        equippedFace: profile.equippedFace === item.id ? null : item.id,
      });
    } else {
      syncProfile({
        ...profile,
        equippedHand: profile.equippedHand === item.id ? null : item.id,
      });
    }
  }

  function handleClaimQuest(questId: string) {
    const quest = DAILY_QUESTS.find((q) => q.id === questId);
    if (!quest || profile.claimedQuests.includes(questId)) return;

    const prevLevel = Math.min(10, Math.floor(profile.xp / 100) + 1);
    const nextXp = profile.xp + quest.rewardXp;
    const nextLevel = Math.min(10, Math.floor(nextXp / 100) + 1);
    const levelUpBonus = nextLevel > prevLevel ? 30 : 0;

    syncProfile({
      ...profile,
      xp: nextXp,
      pearls: profile.pearls + quest.rewardPearls + levelUpBonus,
      claimedQuests: [...profile.claimedQuests, questId],
    });
    setSpeech("일일 퀘스트 보상 수령!");
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-5">
        <div className="text-sm text-muted">불러오는 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-5 px-4 md:py-8 md:px-6">
      <div className="mx-auto max-w-[420px] lg:max-w-[1120px] lg:grid lg:grid-cols-[340px_1fr] lg:gap-6 items-start">
        {/* Left Column: Hangyodon Status & Daily Progress */}
        <aside className="lg:sticky lg:top-8 space-y-4 mb-5 lg:mb-0">
          <section className="rounded-xl bg-surface border border-border p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sub-surface text-primary-deep border border-border font-numeric">
                  Lv.{level}
                </span>
                <h1 className="mt-1.5 text-lg font-bold tracking-tight text-on-surface">
                  {levelTitle}
                </h1>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sub-surface border border-border">
                  <PearlIcon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold font-numeric text-on-surface">
                    {profile.pearls}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center py-2">
              <HangyodonAvatar
                equippedHead={profile.equippedHead}
                equippedFace={profile.equippedFace}
                equippedHand={profile.equippedHand}
                onPet={handlePet}
              />
              <div className="mt-3 w-full rounded-lg bg-sub-surface border border-border px-3.5 py-2 text-center text-xs font-medium text-on-sub-surface">
                {speech}
              </div>
            </div>

            {/* XP Progress */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted">경험치</span>
                <span className="font-numeric font-semibold text-on-surface">
                  {xpInLevel} / 100 XP
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-sub-surface overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-250 ease-out"
                  style={{ width: `${xpInLevel}%` }}
                />
              </div>
            </div>

            {/* Combo & Total */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-background border border-border px-3 py-2">
                <div className="text-[11px] font-medium text-muted">
                  오늘 콤보
                </div>
                <div className="text-sm font-bold font-numeric text-secondary">
                  {profile.combo} COMBO
                </div>
              </div>
              <div className="rounded-lg bg-background border border-border px-3 py-2">
                <div className="text-[11px] font-medium text-muted">
                  누적 완료
                </div>
                <div className="text-sm font-bold font-numeric text-on-surface">
                  {profile.totalCompleted} 개
                </div>
              </div>
            </div>
          </section>

          {/* Daily Completion Gauge */}
          <section className="rounded-xl bg-surface border border-border p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-on-surface">
                오늘 달성률
              </span>
              <span className="text-xs font-bold font-numeric text-primary">
                {completionRate}%
              </span>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-sub-surface">
              <div
                className="h-full rounded-full bg-primary transition-all duration-250 ease-out"
                style={{ width: `${completionRate}%` }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-surface border border-border rounded-full p-0.5 text-primary transition-all duration-250 ease-out"
                style={{ left: `${Math.max(4, Math.min(96, completionRate))}%` }}
              >
                <FishIcon className="w-3.5 h-3.5" />
              </div>
            </div>
            <p className="mt-2 text-[11px] text-muted font-numeric">
              오늘 {dailyCompletedCount} / {dailyTotalCount} 완료
            </p>
          </section>
        </aside>

        {/* Right Column: Main Workspace */}
        <main className="space-y-4">
          {/* Segmented Tab Bar */}
          <nav
            aria-label="메뉴 탭"
            className="grid grid-cols-3 gap-1.5 rounded-xl bg-surface border border-border p-1.5 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setActiveTab("todos")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors duration-120 ease-out cursor-pointer ${
                activeTab === "todos"
                  ? "bg-primary text-on-primary"
                  : "text-muted hover:bg-sub-surface/60"
              }`}
            >
              <ListIcon className="w-4 h-4" />
              <span>할 일</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("shop")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors duration-120 ease-out cursor-pointer ${
                activeTab === "shop"
                  ? "bg-primary text-on-primary"
                  : "text-muted hover:bg-sub-surface/60"
              }`}
            >
              <ShopIcon className="w-4 h-4" />
              <span>진주 상점</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("quests")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors duration-120 ease-out cursor-pointer ${
                activeTab === "quests"
                  ? "bg-primary text-on-primary"
                  : "text-muted hover:bg-sub-surface/60"
              }`}
            >
              <TrophyIcon className="w-4 h-4" />
              <span>퀘스트</span>
            </button>
          </nav>

          {/* Tab 1: To-Do List */}
          {activeTab === "todos" && (
            <div className="space-y-4">
              {/* Add Todo Form */}
              <form
                onSubmit={handleAddTodo}
                className="rounded-xl bg-surface border border-border p-4 shadow-sm space-y-3"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="할 일을 입력하세요"
                    className="flex-1 rounded-lg bg-background border border-border px-3 py-2 text-sm text-on-surface placeholder:text-muted focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    aria-label="할 일 추가"
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-on-primary hover:bg-primary-deep transition-colors duration-120 ease-out cursor-pointer"
                  >
                    <PlusIcon className="w-4 h-4" />
                    <span>추가</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewCategory(cat)}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold border transition-colors duration-120 ease-out cursor-pointer ${
                          newCategory === cat
                            ? "bg-primary text-on-primary border-primary"
                            : "bg-background text-muted border-border hover:border-primary/50"
                        }`}
                      >
                        #{cat}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setNewImportant((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold border transition-colors duration-120 ease-out cursor-pointer ${
                      newImportant
                        ? "bg-secondary text-on-secondary border-secondary"
                        : "bg-background text-muted border-border"
                    }`}
                  >
                    <StarIcon className="w-3.5 h-3.5" filled={newImportant} />
                    <span>중요</span>
                  </button>
                </div>
              </form>

              {/* Category Filter & Bulk Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(["전체", ...CATEGORIES] as FilterType[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFilter(item)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors duration-120 ease-out cursor-pointer ${
                        filter === item
                          ? "bg-sub-surface text-primary-deep border-primary"
                          : "bg-surface text-muted border-border hover:bg-sub-surface/50"
                      }`}
                    >
                      {item === "전체" ? "전체보기" : `#${item}`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!hasUncompletedInFilter}
                    onClick={handleSelectAll}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition-colors duration-120 ease-out ${
                      !hasUncompletedInFilter
                        ? "bg-surface text-muted border-border opacity-50 cursor-not-allowed"
                        : "bg-primary text-on-primary border-primary hover:bg-primary-deep cursor-pointer"
                    }`}
                  >
                    전체 선택
                  </button>
                  <button
                    type="button"
                    disabled={!hasCompletedInFilter}
                    onClick={handleDeleteCompleted}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition-colors duration-120 ease-out ${
                      !hasCompletedInFilter
                        ? "bg-sub-surface text-muted border-border opacity-50 cursor-not-allowed"
                        : "bg-surface text-error border-border hover:bg-sub-surface/50 cursor-pointer"
                    }`}
                  >
                    완료 삭제
                  </button>
                </div>
              </div>

              {/* Todo Items */}
              <div className="space-y-2.5">
                {filteredTodos.length === 0 ? (
                  <div className="rounded-xl bg-surface border border-border p-8 text-center text-sm text-muted">
                    등록된 할 일이 없습니다.
                  </div>
                ) : (
                  filteredTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className={`flex items-center gap-3 rounded-xl bg-surface border p-3.5 transition-colors duration-120 ease-out ${
                        todo.important && !todo.completed
                          ? "border-secondary/60"
                          : "border-border"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleTodo(todo.id)}
                        aria-label="완료 토글"
                        className={`flex items-center justify-center w-5 h-5 rounded-md border transition-colors duration-120 ease-out cursor-pointer ${
                          todo.completed
                            ? "bg-primary border-primary text-on-primary"
                            : "bg-background border-border hover:border-primary"
                        }`}
                      >
                        {todo.completed && <CheckIcon className="w-3.5 h-3.5" />}
                      </button>

                      <div className="flex-1 min-w-0">
                        {editingId === todo.id ? (
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") handleSaveEdit(todo.id);
                                if (e.key === "Escape") setEditingId(null);
                              }}
                              autoFocus
                              className="flex-1 rounded-md bg-background border border-primary px-2 py-1 text-sm text-on-surface focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(todo.id)}
                              className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-on-primary cursor-pointer"
                            >
                              저장
                            </button>
                          </div>
                        ) : (
                          <>
                            <p
                              className={`text-sm break-words ${
                                todo.completed
                                  ? "line-through text-muted"
                                  : "text-on-surface font-medium"
                              }`}
                            >
                              {todo.text}
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                              <span className="text-[11px] font-medium text-muted">
                                #{todo.category}
                              </span>
                              {todo.important && (
                                <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-secondary">
                                  <StarIcon className="w-3 h-3" filled />
                                  중요
                                </span>
                              )}
                            </div>
                          </>
                        )}
                      </div>

                      {editingId !== todo.id && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(todo)}
                            aria-label="수정"
                            className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-sub-surface transition-colors duration-120 cursor-pointer"
                          >
                            <EditIcon className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTodo(todo.id)}
                            aria-label="삭제"
                            className="p-1.5 rounded-lg text-muted hover:text-error hover:bg-sub-surface transition-colors duration-120 cursor-pointer"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Pearl Shop */}
          {activeTab === "shop" && (
            <div className="space-y-4">
              <section className="rounded-xl bg-surface border border-border p-4 shadow-sm">
                <h2 className="text-sm font-bold text-on-surface mb-3">
                  간식 선물하기
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SNACK_ITEMS.map((snack) => {
                    const canAfford = profile.pearls >= snack.cost;
                    return (
                      <div
                        key={snack.id}
                        className="flex items-center justify-between rounded-lg bg-background border border-border p-3"
                      >
                        <div>
                          <div className="text-sm font-semibold text-on-surface">
                            {snack.name}
                          </div>
                          <div className="text-xs text-primary font-numeric font-medium">
                            +{snack.xpGain} XP
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => handleBuySnack(snack.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold font-numeric transition-colors duration-120 ${
                            canAfford
                              ? "bg-primary text-on-primary hover:bg-primary-deep cursor-pointer"
                              : "bg-sub-surface text-muted opacity-60 cursor-not-allowed"
                          }`}
                        >
                          <PearlIcon className="w-3.5 h-3.5" />
                          <span>{snack.cost}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-xl bg-surface border border-border p-4 shadow-sm">
                <h2 className="text-sm font-bold text-on-surface mb-3">
                  액세서리 꾸미기
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACCESSORY_ITEMS.map((item) => {
                    const owned = profile.ownedItems.includes(item.id);
                    const equipped =
                      profile.equippedHead === item.id ||
                      profile.equippedFace === item.id ||
                      profile.equippedHand === item.id;
                    const canAfford = profile.pearls >= item.cost;

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between rounded-lg border p-3 ${
                          equipped
                            ? "bg-sub-surface/70 border-primary"
                            : "bg-background border-border"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <AccessoryPreview itemId={item.id} />
                          <div>
                            <div className="text-sm font-semibold text-on-surface">
                              {item.name}
                            </div>
                            <div className="text-xs text-muted">
                              {item.slot === "head"
                                ? "머리 슬롯"
                                : item.slot === "face"
                                ? "얼굴 슬롯"
                                : "손 슬롯"}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={!owned && !canAfford}
                          onClick={() => handleAccessoryAction(item.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-120 ${
                            owned
                              ? equipped
                                ? "bg-secondary text-on-secondary cursor-pointer"
                                : "bg-primary text-on-primary cursor-pointer"
                              : canAfford
                              ? "bg-primary text-on-primary hover:bg-primary-deep cursor-pointer"
                              : "bg-sub-surface text-muted opacity-60 cursor-not-allowed"
                          }`}
                        >
                          {owned ? (
                            <span>{equipped ? "해제" : "착용"}</span>
                          ) : (
                            <>
                              <PearlIcon className="w-3.5 h-3.5" />
                              <span className="font-numeric">{item.cost}</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* Tab 3: Quests & Achievements */}
          {activeTab === "quests" && (
            <div className="space-y-4">
              <section className="rounded-xl bg-surface border border-border p-4 shadow-sm">
                <h2 className="text-sm font-bold text-on-surface mb-3">
                  일일 퀘스트
                </h2>
                <div className="space-y-2.5">
                  {DAILY_QUESTS.map((quest) => {
                    const claimed = profile.claimedQuests.includes(quest.id);
                    const progress =
                      quest.id === "q_combo_3"
                        ? profile.combo
                        : dailyCompletedCount;
                    const completed = progress >= quest.target;

                    return (
                      <div
                        key={quest.id}
                        className="flex items-center justify-between rounded-lg bg-background border border-border p-3"
                      >
                        <div>
                          <div className="text-sm font-semibold text-on-surface">
                            {quest.title}
                          </div>
                          <div className="mt-0.5 text-xs text-muted font-numeric">
                            진행 {Math.min(progress, quest.target)} /{" "}
                            {quest.target} · 보상 +{quest.rewardXp} XP, +
                            {quest.rewardPearls} 진주
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={!completed || claimed}
                          onClick={() => handleClaimQuest(quest.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-120 ${
                            claimed
                              ? "bg-sub-surface text-muted cursor-default"
                              : completed
                              ? "bg-primary text-on-primary hover:bg-primary-deep cursor-pointer"
                              : "bg-sub-surface text-muted opacity-60 cursor-not-allowed"
                          }`}
                        >
                          {claimed ? "완료" : "수령"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-xl bg-surface border border-border p-4 shadow-sm">
                <h2 className="text-sm font-bold text-on-surface mb-3">
                  업적 도감
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ACHIEVEMENTS.map((ach) => {
                    const unlocked = ach.check(profile);
                    return (
                      <div
                        key={ach.id}
                        className={`rounded-lg border p-3 ${
                          unlocked
                            ? "bg-sub-surface/70 border-primary"
                            : "bg-background border-border opacity-65"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-on-surface">
                            {ach.title}
                          </span>
                          <span
                            className={`text-[11px] font-semibold ${
                              unlocked ? "text-primary" : "text-muted"
                            }`}
                          >
                            {unlocked ? "해금됨" : "미달성"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted">
                          {ach.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
