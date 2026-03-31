const SectionTitle = ({ title, centered = false }) => {
  return (
    <div className={centered ? "text-center" : ""}>
      <h2 className="section-title">{title}</h2>
      <div className={`title-underline ${centered ? "mx-auto" : ""}`} />
    </div>
  );
};

export default SectionTitle;
