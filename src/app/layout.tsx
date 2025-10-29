'use client'

import { BooksContextProvider } from "@/hooks/useBooksContextProvider";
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
    // MUI Context Provider to accommodate themes
    <html lang="en" suppressHydrationWarning>
      <AppRouterCacheProvider>
        <ThemeProvider theme={GlobalTheme}>
          <CssBaseline enableColorScheme />
          <body>
            <InitColorSchemeScript attribute="class" />
            {/* Placed BooksContextProvider here so the context can be accessible anywhere in the tree */}
            <BooksContextProvider>
              {children}
            </BooksContextProvider>
          </body>
        </ThemeProvider>
      </AppRouterCacheProvider>
    </html>
  );
}
