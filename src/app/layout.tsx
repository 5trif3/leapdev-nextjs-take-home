'use client'

import { GlobalTheme } from "@/themes/GlobalTheme";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <AppRouterCacheProvider>
        <ThemeProvider theme={GlobalTheme}>
          <CssBaseline enableColorScheme />
          <body>
            <InitColorSchemeScript attribute="class" />
            {children}
          </body>
        </ThemeProvider>
      </AppRouterCacheProvider>
    </html>
  );
}
