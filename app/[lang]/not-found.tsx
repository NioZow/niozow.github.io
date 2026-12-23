import { ErrorScreen } from "@/components/error-screen";

// notFound() inside a language's pages. Unknown URLs get app/global-not-found.tsx instead.
export default function NotFound() {
  return <ErrorScreen kind="notFound" />;
}
