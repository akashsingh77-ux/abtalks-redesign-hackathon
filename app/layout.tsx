import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABTalks — 60 Days. 60 Builds.",
  description:
    "A 60-day coding challenge for Indian college students. Build daily, prove it on GitHub and LinkedIn, get visible to recruiters.",
};

// Runs before React hydrates. Reads the persisted theme (or falls back to
// system preference), and sets [data-theme] on <html> synchronously so
// there is no flash of the wrong theme on load. Kept as a plain string so
// it can be inlined — it must run before first paint, not as a React effect.
const themeInitScript = `
(function () {
  try {
    var STORAGE_KEY = "abtalks-theme";
    var stored = localStorage.getItem(STORAGE_KEY);
    var theme = stored;
    if (!theme || theme === "system") {
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      theme = prefersDark ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
