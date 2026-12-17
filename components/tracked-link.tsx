"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { ChurchEvent } from "@/lib/analytics";
import { trackChurchEvent } from "@/lib/analytics";
export function TrackedLink({ event, ...props }: ComponentProps<typeof Link> & { event: ChurchEvent }) { return <Link {...props} onClick={(click) => { props.onClick?.(click); trackChurchEvent(event); }}/>; }
export function TrackedAnchor({ event, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { event: ChurchEvent }) { return <a {...props} onClick={(click) => { props.onClick?.(click); trackChurchEvent(event); }}/>; }
