export default function SectionHeader({ command, args, file, index, label, meta }) {
  return (
    <div className="section-bar">
      <div className="section-bar-cmd">
        <span className="tok-prompt">&gt;&gt;</span>
        <span className="tok-cmd">{command}</span>
        {args ? <span className="tok-arg">{args}</span> : null}
        {file ? <span className="tok-file">{file}</span> : null}
        <span className="tok-index">
          [{index} // {label}]
        </span>
      </div>
      {meta ? <span className="section-bar-meta">{meta}</span> : null}
    </div>
  );
}
