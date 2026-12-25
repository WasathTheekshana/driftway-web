import Link from "next/link";
import { Document } from "@/components/Document";

export default function NotFound() {
  return (
    <Document title="Nothing out here">
      <p>That page doesn&rsquo;t exist, or it has moved.</p>
      <p>
        <Link href="/">Back to Driftway</Link>
      </p>
    </Document>
  );
}
