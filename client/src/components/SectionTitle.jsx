/**
 * Reusable section header primitive with optional monospace eyebrow and lead copy.
 */
function SectionTitle({ eyebrow, title, lead, titleId, className = '' }) {
  return (
    <div className={`section-title ${className}`.trim()}>
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2 id={titleId} className="section-heading">
        {title}
      </h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}

export default SectionTitle;
