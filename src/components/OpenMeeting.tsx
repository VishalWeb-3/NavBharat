/** "Open meeting" link at the top of a mentor session in /admin. */
export default function OpenMeeting({ data }: { data?: { link?: string | null } }) {
  if (!data?.link) return null;
  return (
    <p style={{ marginBottom: 24 }}>
      <a href={data.link} target="_blank" rel="noreferrer" className="btn btn--style-primary btn--size-medium">
        Open meeting
      </a>
    </p>
  );
}
