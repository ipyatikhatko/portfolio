"use client";

import NextLink from "next/link";
import { useTransitionRouter } from "next-view-transitions";
import type { ComponentProps, MouseEvent } from "react";

export default function TransitionLink(props: ComponentProps<typeof NextLink>) {
  const router = useTransitionRouter();

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    props.onClick?.(event);
    const anchor = event.currentTarget;
    const destination = new URL(anchor.href);

    // Preserve native scrolling, keyboard actions, downloads and new-tab gestures.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.detail === 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (anchor.target && anchor.target !== "_self") ||
      anchor.hasAttribute("download") ||
      destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    event.preventDefault();
    const navigateRoute = props.replace ? router.replace : router.push;
    navigateRoute(destination.pathname + destination.search + destination.hash, {
      scroll: props.scroll ?? true,
    });
  }

  return <NextLink {...props} onClick={navigate} />;
}
