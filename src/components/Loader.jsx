export default function Loader({ loading, error, children }) {
  if (loading) return <div className="loader" aria-label="Loading" />;
  if (error) return <div className="alert alert-bad">{error}</div>;
  return children;
}
