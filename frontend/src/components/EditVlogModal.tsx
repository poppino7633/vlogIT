import { useState } from "react";
import type { Vlog } from "../types/vlog";

import {
  getVideoUrl,
  getThumbnailUrl,
  updateVlog,
  deleteVlog
} from "../services/vlogService";

import "./VlogModal.css";

interface EditVlogModalProps {
  vlog: Vlog;
  onClose: () => void;
  onUpdated: (vlog: Vlog) => void;
  onDeleted: (id: string) => void;
}

export default function EditVlogModal({
  vlog,
  onClose,
  onUpdated,
  onDeleted
}: EditVlogModalProps) {
  const [title, setTitle] = useState(vlog.title);
  const [description, setDescription] = useState(vlog.description);
  const [tags, setTags] = useState(vlog.tags.join(", "));

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setBusy(true);
    setError(null);

    try {
      const updated = await updateVlog(vlog._id, {
        title,
        description,
        tags: tags.split(",")
          .map(tag => tag.trim())
          .filter(Boolean)
      });

      onUpdated(updated);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed"
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setError(null);

    try {
      await deleteVlog(vlog._id);

      onDeleted(vlog._id);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Deletion failed"
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="vlog_modal_overlay"
      onClick={() => !busy && onClose()}
    >
      <div
        className="edit_vlog_modal"
        role="dialog"
        aria-modal="true"
        aria-label="Edit vlog"
        onClick={e => e.stopPropagation()}
      >
        <button
          className="vlog_modal_close"
          onClick={onClose}
          disabled={busy}
          aria-label="Close"
        >
          ×
        </button>

        <div className="edit_vlog_content">
          <video
            className="edit_vlog_preview"
            src={getVideoUrl(vlog._id)}
            poster={getThumbnailUrl(vlog._id)}
            preload="metadata"
            controls
          />

          <div className="edit_vlog_fields">
            <label>
              Video name:
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                maxLength={150}
                disabled={busy}
              />
            </label>

            <label>
              Description:
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                maxLength={5000}
                disabled={busy}
              />
            </label>

            <label>
              Tags:
              <input
                value={tags}
                onChange={e => setTags(e.target.value)}
                placeholder="Comma-separated tags"
                disabled={busy}
              />
            </label>
          </div>
        </div>

        {error && (
          <p className="vlog_modal_error">{error}</p>
        )}

        <div className="edit_vlog_actions">
          <button
            onClick={handleDelete}
            disabled={busy}
          >
            Delete video
          </button>

          <button
            onClick={handleSave}
            disabled={busy || !title.trim()}
          >
            {busy ? "Please wait..." : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
