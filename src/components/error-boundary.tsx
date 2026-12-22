import { Button, Text } from "@cloudflare/kumo";
import { useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";

export function ErrorBoundary({ error }: ErrorComponentProps) {
  const router = useRouter();
  const message = error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="grid gap-1.5">
        <Text variant="heading" size="lg" as="h1">
          Something went wrong
        </Text>
        <Text>{message}</Text>
      </div>
      <Button onClick={() => router.invalidate()}>Try again</Button>
    </div>
  );
}
