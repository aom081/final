export default function ErrorMessage({ error }) {
  if (!error) return null;
  return (
    <div className="alert alert-error my-2">
      <span>{error}</span>
    </div>
  );
}
