import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import Link from "next/link";
import { CodeBlock } from "@/components/mdx/code-block";
import { Callout } from "@/components/mdx/callout";

function Anchor({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (href.startsWith("#")) return <a href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

const components: MDXComponents = {
  a: Anchor,
  pre: CodeBlock,
  table: (props) => (
    <div className="table-wrap" tabIndex={0}>
      <table {...props} />
    </div>
  ),
  // Plain <img> on purpose: the default next/image optimizer is unavailable in a static export.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  img: (props) => <img loading="lazy" decoding="async" {...props} />,
  Callout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
