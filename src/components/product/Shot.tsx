import Image from "next/image";

import { appScreenshots, SHOT_HEIGHT, SHOT_WIDTH, type ScreenshotKey } from "@/config/screenshots";
import { cn } from "@/lib/utils";

type ShotProps = {
  name: ScreenshotKey;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Show the "real screenshot" caption under the image. */
  caption?: boolean;
};

/** A real screenshot of the desktop app in a plain window frame. */
export function Shot({ name, sizes = "(min-width: 1024px) 640px, 100vw", priority = false, className, caption = true }: ShotProps) {
  const shot = appScreenshots[name];
  return (
    <figure className={cn("m-0", className)}>
      <div className="overflow-hidden rounded-xl border border-line-strong bg-night-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={SHOT_WIDTH}
          height={SHOT_HEIGHT}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-faint">
          <span className="font-medium text-muted">{shot.label}.</span> Real screenshot from the DevLaunch 1.1.0
          development build.
        </figcaption>
      ) : null}
    </figure>
  );
}
