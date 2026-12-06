import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-semibold">Bulunamadı</h1>
      <Link href="/" className="text-brand hover:underline">
        İlanlara dön
      </Link>
    </div>
  );
}
