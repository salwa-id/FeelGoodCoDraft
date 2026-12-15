import Image from "next/image";
import type { Person } from "@/content/about";
import { cn } from "@/lib/cn";

function initials(name: string) {
  const parts = name.split(" ");
  return parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0];
}

/* Square portrait, name, role and bio (proposal §3). Initials stand in until photography arrives. */
export function PersonRow({ person, size = "lg" }: { person: Person; size?: "lg" | "md" }) {
  const lg = size === "lg";
  return (
    <article
      data-reveal
      className={cn(
        "grid grid-cols-1 gap-6",
        lg
          ? "items-center md:grid-cols-[15rem_minmax(0,1fr)] md:gap-14"
          : "items-start sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-8",
      )}
    >
      <div
        className={cn(
          "relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-cream-deep font-black text-charcoal",
          lg ? "w-[min(12.5rem,60vw)] text-[3.5rem] md:w-60" : "w-24 text-[1.75rem]",
        )}
      >
        {person.photo ? (
          <Image
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            fill
            sizes={lg ? "15rem" : "10.5rem"}
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true">{initials(person.name)}</span>
        )}
      </div>
      <div className="flex max-w-2xl min-w-0 flex-col gap-1">
        <h3 className={cn("leading-snug font-bold", lg ? "text-h2" : "text-h3")}>{person.name}</h3>
        <p className="text-xs font-bold tracking-[0.06em]">{person.role}</p>
        <div className="mt-2 flex flex-col gap-2 text-sm">
          {person.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
