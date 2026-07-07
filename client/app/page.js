export default function Home() {
  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Restaurant Management</h1>
      <p className="text-base-content/70 max-w-md text-center">
        Foundation setup complete. DaisyUI theme and Tailwind are active.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-primary">
          Primary Button
        </button>
        <div className="card bg-base-200 w-64 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Test Card</h2>
            <p>Tailwind + DaisyUI are working.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
