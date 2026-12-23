"use client";

import { ErrorScreen } from "@/components/error-screen";

// A page that throws while rendering in the browser. It keeps the site's header and footer.
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorScreen kind="error" onRetry={retry} />;
}
