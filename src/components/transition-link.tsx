"use client";

import NextLink from "next/link";
import { useSiteRouter } from "@/providers/navigation";
import type { ComponentProps, MouseEvent } from "react";

export default function TransitionLink(props: ComponentProps<typeof NextLink>) {
  const router = useSiteRouter();

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    props.onClick?.(event);
    const anchor = event.currentTarget;
    const destination = new URL(anchor.href);

    // Downloads, external handlers and new-tab gestures belong to the browser.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (anchor.target && anchor.target !== "_self") ||
      anchor.hasAttribute("download") ||
      destination.origin !== window.location.origin
    ) return;

    event.preventDefault();
    router.navigate(destination.href, { replace: props.replace, scroll: props.scroll });
  }

  return <NextLink {...props} onClick={navigate} />;
}
