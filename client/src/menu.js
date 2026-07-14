export const MENU = [
  {
    group: "현황",
    items: [{ label: "대시보드", path: "/", icon: "grid" }],
  },
  {
    group: "계획",
    items: [
      { label: "오더 관리", path: "/orders", icon: "clipboard" },
      { label: "오더 현황", path: "/order-status", icon: "calendar" },
      { label: "생산 계획", path: "/production-plan", icon: "table" },
      { label: "Working Day", path: "/working-day", icon: "calendar" },
      { label: "룸 채팅", path: "/room-chat", icon: "chat" },
      { label: "장기계획", path: "/long-term-plan", icon: "trend" },
    ],
  },
  {
    group: "재고",
    items: [
      { label: "가용재고 (제품)", path: "/stock-available", icon: "box" },
      { label: "재고 조회", path: "/materials", icon: "layers" },
      { label: "시점 재고", path: "/stock-point-in-time", icon: "calendar" },
    ],
  },
  {
    group: "분석",
    items: [{ label: "생산현황", path: "/production-status", icon: "chart" }],
  },
];
