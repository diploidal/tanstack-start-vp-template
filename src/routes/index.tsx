import { Text } from "@cloudflare/kumo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="grid gap-1.5">
      <Text variant="heading" size="lg" as="h1">
        Welcome to TanStack Start
      </Text>
      <Text>
        Edit <code className="text-[0.9em]">src/routes/index.tsx</code> to get started.
      </Text>
    </div>
  );
}
