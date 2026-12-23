import Link from "next/link";

// The Academy now lives on the Teaching page; this keeps old links working.
export const metadata = {
  title: "AstroStat Academy — Andreas Tersenov",
  alternates: { canonical: "/teaching/" },
  robots: { index: false },
};

export default function AcademyRedirect() {
  return (
    <section className="section">
      <div className="container-1200">
        <script dangerouslySetInnerHTML={{ __html: 'location.replace("/teaching/")' }} />
        <p>
          This page has moved to <Link href="/teaching">Teaching</Link>.
        </p>
      </div>
    </section>
  );
}
