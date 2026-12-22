import { forwardRef } from "react";
import { LinkProvider, Toasty } from "@cloudflare/kumo";
import type { LinkComponentProps } from "@cloudflare/kumo";
import { Link } from "@tanstack/react-router";

// Makes Kumo links (Link, LinkButton, ...) navigate client-side through TanStack Router
const AppLink = forwardRef<HTMLAnchorElement, LinkComponentProps>(
  // oxlint-disable-next-line typescript/no-deprecated -- LinkButton still passes `to`; keep it off the <a>
  ({ href, to: _to, ...props }, ref) => {
    const isInternal = href?.startsWith("/") && !href.startsWith("//");

    return isInternal ? (
      // `to` is required by the types, but only `href` handles search params and hash
      <Link ref={ref} to={href} href={href} {...props} />
    ) : (
      <a ref={ref} href={href} {...props} />
    );
  },
);
AppLink.displayName = "AppLink";

export function KumoProvider({ children }: { children: React.ReactNode }) {
  return (
    <LinkProvider component={AppLink}>
      <Toasty>{children}</Toasty>
    </LinkProvider>
  );
}
