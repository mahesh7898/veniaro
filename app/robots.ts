import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

/**
 * Answer-engine crawlers, listed explicitly.
 *
 * `*` already allows all of these, so this group changes nothing today — it
 * exists because being quoted by answer engines is a stated goal, and an
 * intentional allow is worth more than an accident of the wildcard. It is also
 * the single place to change if that decision is ever reversed: adding
 * `disallow: "/"` here opts out of AI crawling without touching anything else.
 *
 * OAI-SearchBot / PerplexityBot / ClaudeBot fetch pages to answer and cite;
 * GPTBot / ChatGPT-User / Claude-Web / CCBot / Applebot-Extended / Google-Extended
 * govern training and assistant use. We allow both: the pages state what Veniaro
 * builds, and there is nothing on them we would not want quoted.
 */
const ANSWER_ENGINE_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ANSWER_ENGINE_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
