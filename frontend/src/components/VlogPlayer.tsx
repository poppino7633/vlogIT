import type { Vlog } from "../types/vlog";

import {
  getVideoUrl,
  getThumbnailUrl
} from "../services/vlogService";

import "./VlogModal.css";
import "./VlogPlayer.css";

interface VlogPlayerProps {
  vlog: Vlog;
  onClose: () => void;
}

function formatTimeAgo(date: string): string {
  const seconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  );

  if (seconds < 60)
    return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60)
    return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24)
    return `${hours}h ago`;

  const days = Math.floor(hours / 24);

  return `${days}d ago`;
}

export default function VlogPlayer({
  vlog,
  onClose
}: VlogPlayerProps) {
  return (
    <div
      className="vlog_modal_overlay"
      onClick={onClose}
    >
      <div
        className="vlog_player_modal"
        role="dialog"
        aria-modal="true"
        aria-label={vlog.title}
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          className="vlog_modal_close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <video
          className="vlog_player_video"
          src={getVideoUrl(vlog._id)}
          poster={getThumbnailUrl(vlog._id)}
          controls
          preload="metadata"
          playsInline
        />

        <div className="vlog_player_details">

          <div className="vlog_player_header">
            <h2 className="vlog_player_title">
              {vlog.title}
            </h2>

            <button
              className="vlog_reaction_button"
              type="button"
              disabled
              title="Reactions are not implemented yet"
            >
              <span>🍍</span>
              <span>—</span>
            </button>
          </div>

          <div className="vlog_player_metadata">
            <span>— views</span>

            <span>
              {formatTimeAgo(vlog.createdAt)}
            </span>

            {vlog.tags.length > 0 && (
              <div className="vlog_player_tags">
                <span>Tags:</span>

                {vlog.tags.map(tag => (
                  <span
                    key={tag}
                    className="vlog_player_tag"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="vlog_player_description">
            {vlog.description}
          </p>

          <section className="vlog_comments">
            <span>Comments</span>

            <input
              type="text"
              placeholder="Leave a comment..."
              aria-label="Leave a comment"
              disabled
            />
          </section>

        </div>
      </div>
    </div>
  );
}
