"use client";

import React from "react";
import { usePathname } from "next/navigation";

const Context = React.createContext({});
type Props = {
  children: React.ReactNode;
  env: Record<string, string>;
  lang?: "en" | "ga";
};

/**
 * GlobalContext: Provides global context including tag manager and logger to the application
 * @param {Props} props - The props for the GlobalContext
 */
export function GlobalContext({ children, env }: Props) {
  const pathname = usePathname();
  const [title, setTitle] = React.useState(null);

  React.useEffect(() => {
    if (document.title !== title) setTitle(document.title);
  }, [pathname]);

  const contextValue = React.useMemo(() => ({ env, title }), [title, env]);
  return <Context value={contextValue}>{children}</Context>;
}

export const useGlobalContext = () =>
  React.use(Context) || ({} as ReturnType<typeof useGlobalContext>);
