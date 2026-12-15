import type { MDXComponents } from "mdx/types";
import { cacheLife } from "next/cache";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Both Shiki themes are emitted as CSS variables on every token; globals.css
 * picks one from the `.dark` class, so code blocks follow the theme toggle
 * without a client component.
 */
const prettyCode: PrettyCodeOptions = {
  theme: { light: "github-light-default", dark: "github-dark-default" },
  keepBackground: false,
  defaultLang: "plaintext",
};

const components: MDXComponents = {
  a: ({ href = "", className, ...props }) => {
    const linkClass = cn(
      "text-accent underline underline-offset-4 hover:text-accent-strong",
      className,
    );
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass} {...props} />
      );
    }
    // Internal links get the locale prefix (`/fr/...`) from the i18n Link.
    if (href.startsWith("/")) return <Link href={href} className={linkClass} {...props} />;
    return <a href={href} className={linkClass} {...props} />;
  },
};

/**
 * Renders a project's MDX body. Compilation and highlighting happen once at
 * build time: the result is cached like the files it comes from.
 * Typography is minimal until the case-study pages (Phase 6).
 */
export async function ProjectBody({ source }: { source: string }) {
  "use cache";
  cacheLife("max");

  return (
    <div className="project-body">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [[rehypePrettyCode, prettyCode]],
          },
        }}
      />
    </div>
  );
}
