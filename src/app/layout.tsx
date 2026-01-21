// Root layout - minimal shell that delegates to locale-specific layouts
// This file is required but the actual layout is in [locale]/layout.tsx

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
