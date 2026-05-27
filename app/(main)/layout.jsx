import Navbar from "@/components/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export const metadata = {
  title: "WMS Project",
  description: "Warehouse Management System App PT. Gunjaya Dua Bersaudara",
};

export default async function MainLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <>
      <Navbar serverSession={session} />
      <main className="px-4 md:px-8 lg:px-14 xl:px-12">{children}</main>
    </>
  );
}
