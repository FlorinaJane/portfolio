import { Check } from "lucide-react";
import { CardDecor, surfaceCardClass } from "@/components/ui/surface-card";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatINR, serviceInquiryHref, type Service } from "@/data";

/** A lead pricing card: icon, title, the price as the largest text, then detail. */
export function ServicePriceCard({ service }: { service: Service }) {
  return (
    <div className={cn(surfaceCardClass(service.featured), "grid h-full")}>
      <CardDecor featured={service.featured} />
      <div className="relative flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-background/60">
            <ServiceIcon name={service.icon} className="size-6 text-accent" />
          </span>
          {service.featured && (
            <span className="font-label rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
              Most popular
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display text-2xl font-semibold">
          {service.title}
        </h3>

        {/* The prefix line is rendered even when empty so the figures in the
            row share a baseline. */}
        <span className="font-label mt-4 block h-5 text-sm font-semibold uppercase leading-5 tracking-[0.12em] text-foreground">
          {"prefix" in service.price ? service.price.prefix : ""}
        </span>

        <span className="flex items-baseline gap-1.5">
          <span className="text-gradient font-display text-5xl font-bold leading-none tracking-tight sm:text-[3.25rem]">
            {"onRequest" in service.price
              ? service.price.onRequest
              : `₹${formatINR(service.price.amount)}`}
          </span>
          {"unit" in service.price && (
            <span className="text-base text-muted">{service.price.unit}</span>
          )}
        </span>

        <p className="mt-4 text-base leading-relaxed text-muted">
          {service.description}
        </p>

        {service.includes && (
          <ul className="mt-5 flex flex-col gap-2.5">
            {service.includes.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="mt-0.5 size-[18px] shrink-0 text-accent"
                />
                <span className="text-[15px] text-foreground/80">{line}</span>
              </li>
            ))}
          </ul>
        )}

        {/* `mt-auto` keeps the buttons on one line across the row even when the
            cards' copy runs to different lengths. */}
        <div className="mt-auto pt-7">
          <ButtonLink
            href={serviceInquiryHref(service.title)}
            variant={service.featured ? "primary" : "outline"}
            className="w-full justify-center"
          >
            {service.cta ?? `Book ${service.title.toLowerCase()}`}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
