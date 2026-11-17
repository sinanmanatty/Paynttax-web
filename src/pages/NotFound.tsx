import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="py-32 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-slate-500">This page does not exist.</p>
      <Link to="/" className="mt-8 inline-block text-brand-600 font-medium">Back to home</Link>
    </section>
  );
}
