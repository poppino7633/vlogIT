import "./VlogCard.css";

interface VlogCardProps {
  title: string;
  views: number;
  thumbnail?: string;
}

export default function VlogCard({
  title,
  views,
  thumbnail
}: VlogCardProps) {
  return (
    <article className="vlog_card">
      <div className="vlog_thumbnail">
        {thumbnail && (
          <img src={thumbnail} alt={title} />
        )}

        <span className="vlog_play_icon">▷</span>
      </div>

      <div className="vlog_details">
        <h3 className="vlog_title">{title}</h3>

        <button
          className="vlog_options"
          aria-label="Vlog options"
        >
          ⋮
        </button>
      </div>

      <div className="vlog_views">
        ▷ {views}
      </div>
    </article>
  );
}
