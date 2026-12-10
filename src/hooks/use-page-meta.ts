import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGE_META, SITE_URL } from "@/lib/page-meta";

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Sets the tab title and the page's head tags from PAGE_META; pages not listed there just get `fallbackTitle`. */
export function usePageMeta(fallbackTitle?: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const meta = PAGE_META[path];
    if (!meta) {
      if (fallbackTitle) document.title = fallbackTitle;
      return;
    }
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="twitter:url"]', "content", url);
    setMeta('meta[property="twitter:title"]', "content", meta.title);
    setMeta('meta[property="twitter:description"]', "content", meta.description);
  }, [pathname, fallbackTitle]);
}
