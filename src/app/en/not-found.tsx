import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return <main className="container py-20 text-center"><h1 className="text-4xl font-extrabold mb-5">Page not found</h1><p className="mb-6 text-[var(--color-text-secondary)]">This page may have moved. You can continue exploring our coding programmes.</p><Link href="/en" className={buttonClass("primary", "lg")}>Back to home</Link></main>;
}
