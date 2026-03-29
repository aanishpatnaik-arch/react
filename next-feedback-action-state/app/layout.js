import "./globals.css";

export const metadata = {
  title: "Next.js Feedback Form",
  description: "Feedback form using server actions and useActionState",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
