import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import type { Vlog } from "../types/vlog";

import { createVlog } from "../services/vlogService";

import "./VlogModal.css";
import "./UploadVlogModal.css";

interface UploadVlogModalProps {
  onClose: () => void;
  onCreated: (vlog: Vlog) => void;
}

const MAX_VIDEO_SIZE = 100 * 1024 * 1024;

export default function UploadVlogModal({
  onClose,
  onCreated
}: UploadVlogModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const [video, setVideo] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!video) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(video);

    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [video]);

  function handleVideoSelection(file?: File) {
    if (!file)
      return;

    setError(null);

    if (file.type !== "video/mp4") {
      setError("Only MP4 videos are supported");
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      setError("Video cannot exceed 100 MB");
      return;
    }

    setVideo(file);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy)
      return;

    if (!video) {
      setError("Please select a video");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a video name");
      return;
    }

    const parsedTags = [...new Set(
      tags.split(",")
        .map(tag => tag.trim().toLowerCase())
        .filter(Boolean)
    )];

    if (parsedTags.length > 10) {
      setError("A vlog can have at most 10 tags");
      return;
    }

    if (parsedTags.some(tag => tag.length > 30)) {
      setError("Tags cannot exceed 30 characters");
      return;
    }

    setBusy(true);
    setError(null);

    try {
      const vlog = await createVlog({
        title: title.trim(),
        description: description.trim(),
        tags: parsedTags,
        video
      });

      onCreated(vlog);
      onClose();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed"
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
      <form
        className="upload_vlog_modal"
        role="dialog"
        aria-modal="true"
        aria-label="Upload vlog"
        onClick={e => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <button
          type="button"
          className="vlog_modal_close"
          onClick={onClose}
          disabled={busy}
          aria-label="Close"
        >
          ×
        </button>

        <div className="upload_vlog_media">
          <input
            ref={fileInput}
            type="file"
            accept="video/mp4"
            hidden
            disabled={busy}
            onChange={e => {
              handleVideoSelection(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          {previewUrl ? (
            <>
              <video
                className="upload_vlog_preview"
                src={previewUrl}
                controls
                playsInline
              />

              <button
                type="button"
                className="upload_replace_button"
                onClick={() => fileInput.current?.click()}
                disabled={busy}
              >
                Change video
              </button>
            </>
          ) : (
            <button
              type="button"
              className="upload_select_button"
              onClick={() => fileInput.current?.click()}
              disabled={busy}
            >
              Upload video
            </button>
          )}
        </div>

        <div className="upload_vlog_details">
          <div className="edit_vlog_fields">
            <label>
              Video name:
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                maxLength={150}
                disabled={busy}
                required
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

          {error && (
            <p className="vlog_modal_error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="upload_submit_button"
            disabled={busy || !video || !title.trim()}
          >
            {busy ? "Uploading..." : "Post vlog"}
          </button>

          {busy && (
            <span className="upload_status" role="status">
              Uploading and processing video...
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
