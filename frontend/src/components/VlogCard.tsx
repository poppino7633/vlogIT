import "./VlogCard.css";

import type { Vlog } from "../types/vlog";
import { getThumbnailUrl } from "../services/vlogService";

interface VlogCardProps {
  vlog: Vlog;
  onPlay?: (vlog: Vlog) => void;
  onEdit?: (vlog: Vlog) => void;
}

export default function VlogCard({
  vlog,
  onPlay,
  onEdit
}: VlogCardProps) {
  return (
    <article className="vlog_card">
      <button
        type="button"
        className="vlog_thumbnail"
        onClick={() => onPlay?.(vlog)}
        aria-label={`Play ${vlog.title}`}
      >
        <img
          src={getThumbnailUrl(vlog._id)}
          alt={vlog.title}
          loading="lazy"
        />

        <span className="vlog_play_icon">▷</span>
      </button>

      <div className="vlog_details">
        <h3 className="vlog_title">
          {vlog.title}
        </h3>

        {onEdit && (
          <button
            type="button"
            className="vlog_options"
            aria-label="Edit vlog"
            onClick={() => onEdit(vlog)}
          >
            ⋮
          </button>
        )}
      </div>
    </article>
  );
}
