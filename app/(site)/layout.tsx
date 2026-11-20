import RootShell from "@/components/RootShell";
import "@/styles/styles.css";
import "@/styles/contrast.css";

// Root layout for every page except the homepage.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell>{children}</RootShell>;
}
