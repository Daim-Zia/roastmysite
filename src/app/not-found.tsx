import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl">🤷</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Roast Not Found</h1>
        <p className="text-zinc-400 mb-6">
          This roast doesn&apos;t exist or hasn&apos;t been completed yet. If you just paid, 
          give it about 60 seconds and refresh.
        </p>
        <Link
          href="/"
          className="inline-flex px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-semibold"
        >
          Roast My Site
        </Link>
      </div>
    </div>
  );
}
