/** "Open classroom" link at the top of a live class in /admin. */
export default function OpenClassroom({ data }: { data?: { link?: string | null } }) {
  if (!data?.link) return null;
  return (
    <p style={{ marginBottom: 24 }}>
      <a href={data.link} target="_blank" rel="noreferrer" className="btn btn--style-primary btn--size-medium">
        Open classroom
      </a>
    </p>
  );
}
