import Navbar from "@/components/Navbar";

export const metadata = {
  title: "WMS Project",
  description: "Warehouse Management System App PT. Gunjaya Dua Bersaudara",
};

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="px-16">{children}</main>
    </>
  );
}
