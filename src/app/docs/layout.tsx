import type { ReactNode } from "react";

import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { AmbientBackground } from "@/components/site/AmbientBackground";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-x-clip pb-16 pt-32 sm:pt-36">
      <AmbientBackground variant="soft" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 lg:hidden">
          <DocsSidebar mobile />
        </div>
        <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <DocsSidebar />
            </div>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
