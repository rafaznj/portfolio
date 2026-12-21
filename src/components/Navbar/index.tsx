import { Link, useRouterState } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LuChevronLeft } from "react-icons/lu";
import { LanguageToggle } from "../LanguageToggle";
import { ThemeToggle } from "../ThemeToggle";
import { name, navLinks, ring } from "../../constants";
import { useScramble } from "use-scramble";

export function Navbar() {
  const { t } = useTranslation();
  const linksRef = useRef<HTMLUListElement>(null);
  const activeBoxContainerRef = useRef<HTMLDivElement>(null);
  const activeBoxRef = useRef<HTMLSpanElement>(null);
  const { ref, replay } = useScramble({
    text: name,
    speed: 0.3,
    scramble: 10,
    playOnMount: false,
    overdrive: false,
    range: [33, 126],
  });

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const path = pathname.replace(/\/$/, "") || "/";
  const isHome = path === "/";

  useLayoutEffect(() => {
    const links = linksRef.current;
    const activeBoxContainer = activeBoxContainerRef.current;
    const activeBox = activeBoxRef.current;
    if (!links || !activeBoxContainer || !activeBox) return;

    const updateActiveBox = () => {
      const activeLink = links.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeLink) {
        activeBox.style.opacity = "0";
        return;
      }

      const linksRect = activeBoxContainer.getBoundingClientRect();
      const activeRect = activeLink.getBoundingClientRect();
      const activeBoxHeight = Math.min(activeRect.height, 30);
      const activeBoxOffset = (activeRect.height - activeBoxHeight) / 2;
      const activeBoxInlinePadding = window.matchMedia("(min-width: 768px)").matches
        ? 0
        : window.matchMedia("(min-width: 360px)").matches
          ? 8
          : 4;
      activeBox.style.width = `${activeRect.width + activeBoxInlinePadding * 2}px`;
      activeBox.style.height = `${activeBoxHeight}px`;
      activeBox.style.transform = `translate(${activeRect.left - linksRect.left - activeBoxInlinePadding}px, ${activeRect.top - linksRect.top + activeBoxOffset}px)`;
      activeBox.style.opacity = "1";
    };

    updateActiveBox();

    const observer = new ResizeObserver(updateActiveBox);
    observer.observe(links);
    observer.observe(activeBoxContainer);
    links.querySelectorAll("a").forEach((link) => observer.observe(link));

    return () => observer.disconnect();
  }, [path]);

  return (
    <header className="mx-auto w-full max-w-4xl px-6 pb-8 pt-16 font-mono max-sm:pt-8">
      <nav className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 max-md:flex-col">
        <div className="relative flex w-full items-center justify-center gap-3 md:w-auto">
          {!isHome && (
            <Link
              to="/"
              className={`absolute left-0 grid size-8 shrink-0 place-items-center rounded ring-1 ring-zinc-900 dark:ring-zinc-100 active:scale-90 md:static md:size-8 lg:absolute lg:right-full lg:left-auto lg:mr-4 ${ring}`}
            >
              <LuChevronLeft aria-hidden="true" className="size-4" />
            </Link>
          )}

          <div className="flex flex-col items-center gap-1 whitespace-nowrap text-center md:items-start md:text-left">
            <span
              ref={ref}
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) replay();
              }}
            />
            <span className="text-zinc-500 dark:text-zinc-400">{t("navbar.role")}</span>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-1 max-[359px]:gap-0 md:w-auto md:flex-nowrap md:justify-start md:gap-8">
          <div ref={activeBoxContainerRef} className="relative w-auto shrink-0">
            <span
              ref={activeBoxRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 rounded border border-zinc-900 opacity-0 transition-[transform,width,height,opacity] duration-300 ease-out dark:border-zinc-100 motion-reduce:transition-none"
            />
            <ul
              ref={linksRef}
              className="flex w-auto flex-nowrap items-center justify-center gap-3.5 max-[359px]:gap-1 md:gap-4"
            >
              {navLinks.map(({ to, key }) => {
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      className={`relative z-10 flex min-h-11 items-center justify-center rounded border border-transparent px-0 text-xs max-[359px]:text-[0.6875rem] md:min-h-0 md:px-2 md:py-px md:text-sm ${ring}`}
                    >
                      {t(`navbar.${key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex shrink-0 items-center gap-0 md:gap-3">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
