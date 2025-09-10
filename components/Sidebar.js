import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md h-screen p-4">
      <h2 className="text-xl font-bold mb-6">OMS</h2>
      <nav className="flex flex-col space-y-2">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/products">Products</Link>
        <Link href="/dashboard/orders">Orders</Link>
        <Link href="/dashboard/users">Users</Link>
      </nav>
    </aside>
  );
}
