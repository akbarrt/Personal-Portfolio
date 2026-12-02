import type { ReactNode } from "react";

type PageIntroProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageIntro({ title, description, children }: PageIntroProps) {
  return (
    <header className="mx-auto w-full max-w-3xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {description ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
