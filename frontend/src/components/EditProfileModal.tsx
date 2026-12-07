import { useState, useEffect, useRef } from "react";
import type { SubmitEvent } from "react";

import { useAuth } from "../context/AuthContext";

import {
  getAvatarUrl,
  updateAvatar,
  updateUsername
} from "../services/userService";

import defaultAvatar from "../assets/default-avatar.png";

import "./VlogModal.css";
import "./EditProfileModal.css";

interface EditProfileModalProps {
  onClose: () => void;
}

export default function EditProfileModal({
  onClose
}: EditProfileModalProps) {
  const { user, refreshUser } = useAuth();

  const [username, setUsername] = useState(user?.username ?? "");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!avatar) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(avatar);

    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [avatar]);

  if (!user)
    return null;

  const usernameChanged = username.trim() !== user.username;
  const hasChanges = usernameChanged || avatar !== null;

  function handleAvatarSelection(file?: File) {
    if (!file)
      return;

    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image");
      return;
    }

    setAvatar(file);
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy || !hasChanges)
      return;

    if (!username.trim()) {
      setError("Username cannot be empty");
      return;
    }

    setBusy(true);
    setError(null);

    let changed = false;

    try {
      if (usernameChanged) {
        await updateUsername(username.trim());
        changed = true;
      }

      if (avatar) {
        await updateAvatar(avatar);
        setAvatar(null);
        changed = true;
      }

      await refreshUser();
      onClose();

    } catch (err) {
      if (changed) {
        await refreshUser().catch(console.error);
      }

      setError(
        err instanceof Error
          ? err.message
          : "Failed to update profile"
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
        className="edit_profile_modal"
        role="dialog"
        aria-modal="true"
        aria-label="Edit profile"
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

        <h2>Edit Profile</h2>

        <div className="edit_profile_content">
          <div className="edit_profile_avatar_section">
            <img
              className="edit_profile_avatar"
              src={
                previewUrl ??
                (user.avatar
                  ? getAvatarUrl(user._id)
                  : defaultAvatar)
              }
              alt="Profile picture"
              onError={e => {
                e.currentTarget.src = defaultAvatar;
              }}
            />

            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              hidden
              disabled={busy}
              onChange={e => {
                handleAvatarSelection(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            <button
              type="button"
              className="change_avatar_button"
              onClick={() => fileInput.current?.click()}
              disabled={busy}
            >
              Change avatar
            </button>
          </div>

          <div className="edit_profile_details">
            <div className="edit_vlog_fields">
              <label>
                Username:
                <input
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  disabled={busy}
                  required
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
              className="save_profile_button"
              disabled={busy || !hasChanges || !username.trim()}
            >
              {busy ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
