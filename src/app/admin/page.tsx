import Admin from "./Admin";

export const metadata = { title: "Admin Dashboard", robots: { index: false } };

export default function Page() {
  // Covers the public site chrome; shortcut: move to an (admin) route group with its own layout when real auth lands.
  return (
    <div className="fixed inset-0 z-[60] overflow-auto">
      <Admin />
    </div>
  );
}
