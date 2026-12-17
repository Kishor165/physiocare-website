
function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left'
}) {
  return (
    <div className={`section-heading text-${align}`}>
      {eyebrow && (
        <span className="section-eyebrow">{eyebrow}</span>
      )}

      <h2 className="section-title">{title}</h2>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

export default SectionTitle;
