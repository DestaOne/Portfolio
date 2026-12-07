/** Raw grid + colour blobs behind everything, for the glass to blur. */
export default function Background() {
  return (
    <>
      <div className="grid-bg absolute inset-0" aria-hidden />
      {["a", "b", "c", "d", "e", "f"].map((id) => (
        <div key={id} className={`blob blob-${id}`} aria-hidden />
      ))}
    </>
  );
}
