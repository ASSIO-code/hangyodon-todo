import { Suspense } from "react";
import { TodoPlanner } from "@/components/TodoPlanner";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center p-5">
          <div className="text-sm text-muted">불러오는 중...</div>
        </div>
      }
    >
      <TodoPlanner />
    </Suspense>
  );
}
