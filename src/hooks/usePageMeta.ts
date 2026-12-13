import { useEffect } from "react";

const DEFAULT_TITLE = "SaaSFlow Pro — Premium SaaS Website Template by PixelCoderStudio";
const DEFAULT_DESCRIPTION =
  "SaaSFlow Pro is a premium, production-ready SaaS website template with seven polished pages, dark and light mode, and thoughtful frontend interactions.";

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | SaaSFlow` : DEFAULT_TITLE;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description ?? DEFAULT_DESCRIPTION);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title ? `${title} | SaaSFlow` : DEFAULT_TITLE);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", description ?? DEFAULT_DESCRIPTION);
  }, [title, description]);
}
