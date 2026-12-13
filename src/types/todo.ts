export type Category = "일상" | "공부" | "운동" | "쇼핑";

export type EquipSlot = "head" | "face" | "hand";

export interface Todo {
  id: string;
  text: string;
  category: Category;
  important: boolean;
  completed: boolean;
  createdAt: string;
}

export interface GameProfile {
  xp: number;
  pearls: number;
  totalCompleted: number;
  combo: number;
  lastCompletedDate: string;
  ownedItems: string[];
  equippedHead: string | null;
  equippedFace: string | null;
  equippedHand: string | null;
  claimedQuests: string[];
  questDate: string;
  snacksFed: number;
  dailyCompletedCount?: number;
  dailyDate?: string;
}

export interface SnackItem {
  id: string;
  name: string;
  cost: number;
  xpGain: number;
  reaction: string;
}

export interface AccessoryItem {
  id: string;
  name: string;
  slot: EquipSlot;
  cost: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  target: number;
  rewardXp: number;
  rewardPearls: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  check: (profile: GameProfile) => boolean;
}

export const CATEGORIES: Category[] = ["일상", "공부", "운동", "쇼핑"];

export const LEVEL_TITLES: string[] = [
  "아기 물고기",
  "수줍은 한교동",
  "물방울 탐험가",
  "사유리의 단짝",
  "어묵 애호가",
  "냉면 마스터",
  "반짝이는 히어로",
  "바닷속 인기스타",
  "진주 수집가",
  "전설의 슈퍼스타 한교동",
];

export const SNACK_ITEMS: SnackItem[] = [
  {
    id: "naengmyeon",
    name: "시원한 냉면",
    cost: 15,
    xpGain: 25,
    reaction: "시원해서 기분이 최고야!",
  },
  {
    id: "shrimp",
    name: "바삭 새우튀김",
    cost: 25,
    xpGain: 45,
    reaction: "바삭바삭! 사유리도 좋아해.",
  },
];

export const ACCESSORY_ITEMS: AccessoryItem[] = [
  { id: "sakura_pin", name: "벚꽃 머리핀", slot: "head", cost: 30 },
  { id: "golden_crown", name: "황금 왕관", slot: "head", cost: 80 },
  { id: "cool_sunglasses", name: "힙한 선글라스", slot: "face", cost: 45 },
  { id: "sparkle_mic", name: "반짝 마이크", slot: "hand", cost: 60 },
];

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: "q_complete_1",
    title: "오늘 할 일 1개 완료",
    target: 1,
    rewardXp: 25,
    rewardPearls: 15,
  },
  {
    id: "q_complete_3",
    title: "오늘 할 일 3개 완료",
    target: 3,
    rewardXp: 25,
    rewardPearls: 25,
  },
  {
    id: "q_combo_3",
    title: "연속 3콤보 달성",
    target: 3,
    rewardXp: 25,
    rewardPearls: 30,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach_first",
    title: "첫 발걸음",
    description: "할 일 1개 완료",
    check: (p) => p.totalCompleted >= 1,
  },
  {
    id: "ach_ten",
    title: "성실한 친구",
    description: "누적 10개 완료",
    check: (p) => p.totalCompleted >= 10,
  },
  {
    id: "ach_combo5",
    title: "멈추지 않아",
    description: "5콤보 달성",
    check: (p) => p.combo >= 5,
  },
  {
    id: "ach_snack3",
    title: "미식가 한교동",
    description: "간식 3회 선물",
    check: (p) => p.snacksFed >= 3,
  },
  {
    id: "ach_collector",
    title: "패션 리더",
    description: "액세서리 2개 보유",
    check: (p) => p.ownedItems.length >= 2,
  },
  {
    id: "ach_lv5",
    title: "어엿한 히어로",
    description: "Lv.5 달성",
    check: (p) => Math.min(10, Math.floor(p.xp / 100) + 1) >= 5,
  },
];

export const PET_REACTIONS: string[] = [
  "오늘도 차분하게 해보자!",
  "사유리짱도 응원하고 있어.",
  "물방울처럼 가볍게 시작해볼까?",
  "무리하지 말고 하나씩 완료하자.",
];
