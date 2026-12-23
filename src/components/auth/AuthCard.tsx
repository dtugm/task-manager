"use client";

import { ReactNode, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { BackgroundEffects } from "@/app/login/components/BackgroundEffects";
import { Alert, AlertDescription } from "@/components/ui/alert";

const noSubscription = () => () => {};

interface AuthCardProps {
  icon: ReactNode;
  title: string;
  description?: string;
  error?: string | null;
  children?: ReactNode;
}

/** Centered card for the pages around signing in. Follows the app theme. */
export function AuthCard({
  icon,
  title,
  description,
  error,
  children,
}: AuthCardProps) {
  const { resolvedTheme } = useTheme();
  // The server does not know the theme, and React keeps the classes it rendered
  const isHydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-indigo-50 dark:bg-slate-900">
      <BackgroundEffects isDark={isHydrated && resolvedTheme === "dark"} />
      <div className="relative z-10 w-full max-w-md px-4 space-y-8">
        <p className="text-center text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-white dark:to-gray-400">
          Geo AIT
        </p>
        <div className="backdrop-blur-xl border rounded-3xl p-8 shadow-2xl bg-white/70 border-white/50 shadow-indigo-100/50 dark:bg-white/10 dark:border-white/20 dark:shadow-black/20 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="p-4 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300 [&_svg]:size-8">
              {icon}
            </div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
              {title}
            </h1>
            {description && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {description}
              </p>
            )}
          </div>
          {error && (
            <Alert
              role="alert"
              className="border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-200"
            >
              <AlertDescription className="text-inherit">
                {error}
              </AlertDescription>
            </Alert>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

export const AUTH_BUTTON_CLASS =
  "w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-6 rounded-xl shadow-lg shadow-indigo-500/25";
export const AUTH_INPUT_CLASS =
  "bg-white/50 border-slate-200 text-slate-900 dark:bg-slate-900/50 dark:border-white/10 dark:text-white";
