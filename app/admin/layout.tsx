export const metadata = {
  title: { absolute: "پنل مدیریت | khaleq" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-scope">{children}</div>;
}
