export const metadata = {
  title: 'Skeleton Image Generator',
  description: 'Generate skeleton and skeletal structure images',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
