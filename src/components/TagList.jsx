export default function TagList({
    // VG: generera knappar från array
    tags = Array.from({ length: 10 }, (_, i) => `Click Tag BTN ${i + 1}`),
    onTagClick,
  }) {
    const handleClick = (label) => {
      console.log("Button clicked!", label); // VG: logga klick
      if (onTagClick) onTagClick(label);
    };
  
    return (
      <div>
        <h3 className="tags-title">Tags</h3>
        <div className="tag-grid">
          {tags.map((t) => (
            <button key={t} className="tag-btn" onClick={() => handleClick(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
    );
  }
  