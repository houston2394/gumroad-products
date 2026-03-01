import Stripe from 'stripe';
let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (_stripe) return _stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('Missing STRIPE_SECRET_KEY. Copy .env.example to .env.local and add your key.');
  }
  _stripe = new Stripe(key, {
    apiVersion: '2023-10-16',
    appInfo: { name: 'SaaS Launch Kit', version: '1.0.0' },
  });
  return _stripe;
}

export { getStripe as stripe };