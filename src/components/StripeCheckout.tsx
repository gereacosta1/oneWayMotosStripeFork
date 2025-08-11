import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51RuoF0ABAyLxI9iOfC25FvaARsB7vn3yMrY9h5qqonNBVjq8Dt8LwFZLk6boMNahKceCvj2HTbR3Dm86Q9SEhE9A00wZgkcNda'); // Reemplaza con tu clave pública de Stripe

export default function StripeCheckout() {
  const handleClick = async () => {
    const res = await fetch('http://localhost:4242/create-checkout-session', { method: 'POST' });
    const data = await res.json();
    window.location.href = data.url;
  };

  return (
    <button
      className="bg-blue-600 text-white px-4 py-2 rounded"
      onClick={handleClick}
    >
      Pagar con Stripe
    </button>
  );
}