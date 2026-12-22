import { Button, Text } from "@cloudflare/kumo";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { serverTimeQueryOptions } from "@/lib/queries/server-time";

export const Route = createFileRoute("/query-example")({
  loader: ({ context }) => context.queryClient.query(serverTimeQueryOptions()),
  component: QueryExample,
});

function QueryExample() {
  const { data, isFetching, refetch } = useSuspenseQuery(serverTimeQueryOptions());

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="grid gap-1.5">
        <Text variant="heading" size="lg" as="h1">
          TanStack Query example
        </Text>
        <Text>
          Server time: <code className="text-[0.9em]">{data}</code>
        </Text>
        <Text variant="secondary">
          Fetched on the server during SSR and cached for 60s. Leave this page and come back within
          that time to get the cached value.
        </Text>
      </div>
      <Button variant="primary" onClick={() => refetch()} loading={isFetching}>
        Refetch
      </Button>
    </div>
  );
}
