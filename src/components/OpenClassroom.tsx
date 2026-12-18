/** "Open classroom" link at the top of a live class in /admin. */
export default function OpenClassroom({ id }: { id?: number | string }) {
  if (!id) return null;
  return (
    <p style={{ marginBottom: 24 }}>
      <a href={`/classroom/${id}`} target="_blank" rel="noreferrer" className="btn btn--style-primary btn--size-medium">
        Open classroom
      </a>
    </p>
  );
}
