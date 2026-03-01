export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-zinc-50">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-6xl font-bold tracking-tight text-center text-zinc-900 mb-8">
          Launch Your SaaS in Minutes.
        </h1>
        <p className="text-xl text-center text-zinc-600 mb-12">
          Next.js 14, Supabase Auth, and Stripe Billing. Pre-configured and ready to ship.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-zinc-800 transition-colors">
            Start Free Trial
          </button>
          <button className="bg-white text-black px-8 py-4 rounded-lg font-semibold border border-zinc-200 hover:bg-zinc-50 transition-colors">
            Read Documentation
          </button>
        </div>
      </div>
    </main>
  );
}
