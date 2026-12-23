/** Pages opened from an emailed link. They work signed in or out. */
const EMAIL_LINK_PATHS = [
  "/verify-email",
  "/forgot-password",
  "/reset-password",
];

export const SIGN_IN_PATHS = ["/login", "/signup"];

export const isEmailLinkPath = (pathname: string) =>
  EMAIL_LINK_PATHS.includes(pathname);

/** Full-screen pages without the sidebar, which need no session. */
export const isAuthPath = (pathname: string) =>
  SIGN_IN_PATHS.includes(pathname) || isEmailLinkPath(pathname);
