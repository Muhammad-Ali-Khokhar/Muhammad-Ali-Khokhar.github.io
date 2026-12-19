const FIELDS = ["Invoice no.", "Due date", "Total"];

/** A tiny live picture of Sourcely: the highlight glides over the page as each field lights up. */
export function SourcelyPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-[132px] grid-cols-2 gap-2.5 overflow-hidden rounded-xl bg-surface-2 p-3"
    >
      <div className="flex flex-col px-1 pt-1.5">
        <div className="doc-line w-4/5 bg-border" />
        <div className="doc-line mt-[30px] w-3/5 bg-border" />
        <div className="doc-line mt-[30px] w-[72%] bg-border" />
      </div>
      <div className="glide" />
      <div className="flex flex-col gap-2">
        {FIELDS.map((field, i) => (
          <div key={field} className="glide-row" style={{ animationDelay: `${i * 2}s` }}>
            <span className="size-2 flex-none rounded-full bg-accent-bright" />
            {field}
          </div>
        ))}
      </div>
    </div>
  );
}
