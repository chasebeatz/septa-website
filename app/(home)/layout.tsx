import RootShell from "@/components/RootShell";
import "@/styles/styles.css";
import "@/styles/home.css";
import "@/styles/contrast.css";

// The homepage has its own root layout because home.css restyles global
// elements (body, header, nav) and must not leak onto other pages.
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell>{children}</RootShell>;
}
