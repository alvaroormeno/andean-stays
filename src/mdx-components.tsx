import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";

function MdxLink({ href, children, ...props }: ComponentProps<"a">) {
  if (!href) {
    return <span>{children}</span>;
  }

  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

const components: MDXComponents = {
  a: MdxLink,
  h2: (props) => (
    <h2
      className="mt-10 font-serif text-2xl font-medium tracking-tight text-charcoal"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 font-serif text-xl font-medium tracking-tight text-charcoal"
      {...props}
    />
  ),
  p: (props) => <p className="mt-4 text-[1.05rem] leading-7 text-charcoal" {...props} />,
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-[1.05rem] leading-7 text-charcoal" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-[1.05rem] leading-7 text-charcoal" {...props} />
  ),
  li: (props) => <li className="pl-1" {...props} />,
  strong: (props) => <strong className="font-semibold text-charcoal" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
