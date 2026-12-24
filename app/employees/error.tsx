"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>Unable to load employee data.</p>
      <button onClick={() => reset()}>
        Try Again
      </button>
    </div>
  );
}