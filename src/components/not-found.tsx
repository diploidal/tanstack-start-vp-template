import { LinkButton, Text } from "@cloudflare/kumo";

export function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="grid gap-1.5">
        <Text variant="heading" size="lg" as="h1">
          404
        </Text>
        <Text>The requested page could not be found.</Text>
      </div>
      <LinkButton href="/" variant="primary">
        Go home
      </LinkButton>
    </div>
  );
}
