import Button from '../components/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="glass max-w-md rounded-2xl border p-8 text-center">
        <h1 className="text-3xl">Page not found</h1>
        <p className="mt-3 mb-6">This page does not exist or has moved.</p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
