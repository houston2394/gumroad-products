"use client";

export default function PricingPage() {
  const handleCheckout = async (priceId: string) => {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        priceId,
        customerEmail: 'user@example.com',
      }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-zinc-50">
      <h1 className="text-5xl font-bold tracking-tight text-zinc-900 mb-4">
        Simple, Transparent Pricing
      </h1>
      <p className="text-lg text-zinc-500 mb-12 max-w-xl text-center">
        Choose the plan that fits your needs. Cancel anytime.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 flex flex-col">
          <h2 className="text-2xl font-semibold text-zinc-900">Starter</h2>
          <p className="text-zinc-500 mt-2">For individuals and small projects.</p>
          <p className="text-4xl font-bold text-zinc-900 mt-6">
            $29<span className="text-lg font-normal text-zinc-400">/mo</span>
          </p>
          <ul className="mt-6 space-y-3 text-zinc-600 flex-1">
            <li>✓ Up to 1,000 active users</li>
            <li>✓ Basic analytics</li>
            <li>✓ Email support</li>
          </ul>
          <button
            onClick={() => handleCheckout('price_STARTER_ID')}
            className="mt-8 w-full bg-zinc-900 text-white py-3 rounded-lg font-semibold hover:bg-zinc-700 transition-colors"
          >
            Get Started
          </button>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-8 flex flex-col text-white ring-2 ring-zinc-900">
          <h2 className="text-2xl font-semibold">Pro</h2>
          <p className="text-zinc-400 mt-2">For growing businesses that need more.</p>
          <p className="text-4xl font-bold mt-6">
            $79<span className="text-lg font-normal text-zinc-400">/mo</span>
          </p>
          <ul className="mt-6 space-y-3 text-zinc-300 flex-1">
            <li>✓ Unlimited active users</li>
            <li>✓ Advanced analytics & reports</li>
            <li>✓ Priority support</li>
            <li>✓ Custom integrations</li>
          </ul>
          <button
            onClick={() => handleCheckout('price_PRO_ID')}
            className="mt-8 w-full bg-white text-zinc-900 py-3 rounded-lg font-semibold hover:bg-zinc-100 transition-colors"
          >
            Get Started
          </button>
        </div>
      </div>
    </main>
  );
}
