"use client";

import { useEffect } from "react";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";

/* Catches errors inside a page. The header and footer stay in place around it. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section-y page-x">
      <div className="page-width flex flex-col items-center gap-8">
        <PageIntro title="Something went wrong">
          <p>This part of the page didn’t load. Trying again usually fixes it.</p>
        </PageIntro>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => retry()}>Try again</Button>
          <ButtonLink href="/" variant="secondary">
            Go to the home page
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
