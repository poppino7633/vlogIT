import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import VlogCard from "../components/VlogCard";
import defaultAvatar from "../assets/default-avatar.png"
import "./Profile.css";
import { getAvatarUrl } from "../services/userService";
import { useEffect, useState } from "react";
import type { Vlog } from "../types/vlog";
import { getUserVlogs } from "../services/vlogService";
import VlogPlayer from "../components/VlogPlayer";
import EditVlogModal from "../components/EditVlogModal";
import UploadVlogModal from "../components/UploadVlogModal";
import EditProfileModal from "../components/EditProfileModal";


export default function Profile() {
  const { user, loading } = useAuth();

  const [vlogs, setVlogs] = useState<Vlog[]>([]);
  const [vlogsLoading, setVlogsLoading] = useState(true);
  const [vlogsError, setVlogsError] = useState<string | null>(null);
  const [playingVlog, setPlayingVlog] = useState<Vlog | null>(null);
  const [editingVlog, setEditingVlog] = useState<Vlog | null>(null);
  const [uploadingVlog, setUploadingVlog] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);

  const userId = user?._id;

  useEffect(() => {
    if (!userId)
      return;

    let cancelled = false;

    setVlogsLoading(true);
    setVlogsError(null);

    getUserVlogs(userId)
      .then(data => {
        if (!cancelled)
          setVlogs(data);
      })
      .catch(err => {
        if (!cancelled)
          setVlogsError(err.message);
      })
      .finally(() => {
        if (!cancelled)
          setVlogsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading)
    return <div>Loading...</div>;

  if (!user)
    return <Navigate to="/login" replace />;

  return (
    <main className="profile_page">
      <div className="profile_container">

        <div className="profile_header">
          <div className="profile_avatar">
            <img
              className={user.avatar ? "avatar_image" : "avatar_placeholder"}

              src={
                user.avatar
                  ? `${getAvatarUrl(user._id)}?v=${encodeURIComponent(user.avatar)}`
                  : defaultAvatar
              }
              alt="Profile avatar"
            />
          </div>

          <div className="profile_info">
            <h1 className="profile_username">
              {user.username}
            </h1>

            <div className="profile_details">
              <span className="profile_subscribers">
                Subscribers: 0
              </span>

              <button className="edit_profile_button"
                onClick={() => setEditingProfile(true)}
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>


        <div className="profile_content">
          <div className="profile_toolbar">
            <button
              type="button"
              className="create_post_button"
              onClick={() => setUploadingVlog(true)}
            >
              Create Post
            </button>

            <h2 className="profile_vlogs_title">
              My Vlogs
            </h2>

            <button
              type="button"
              className="filter_button"
            >
              Filters
            </button>
          </div>

          {vlogsLoading ? (
            <p className="profile_status">
              Loading vlogs...
            </p>
          ) : vlogsError ? (
            <p className="profile_status">
              {vlogsError}
            </p>
          ) : vlogs.length === 0 ? (
            <p className="profile_status">
              Nu ai incarcat niciun Vlog :(
            </p>
          ) : (
            <div className="vlog_grid">
              {vlogs.map(vlog => (
                <VlogCard
                  key={vlog._id}
                  vlog={vlog}
                  onPlay={setPlayingVlog}
                  onEdit={setEditingVlog}
                />
              ))}
            </div>
          )}
        </div>


      </div>


      {playingVlog && (
        <VlogPlayer
          vlog={playingVlog}
          onClose={() => setPlayingVlog(null)}
        />
      )}

      {editingVlog && (
        <EditVlogModal
          key={editingVlog._id}
          vlog={editingVlog}
          onClose={() => setEditingVlog(null)}

          onUpdated={updated => {
            setVlogs(current =>
              current.map(vlog =>
                vlog._id === updated._id ? updated : vlog
              )
            );
          }}

          onDeleted={id => {
            setVlogs(current =>
              current.filter(vlog => vlog._id !== id)
            );
          }}
        />
      )}

      {uploadingVlog && (
        <UploadVlogModal
          onClose={() => setUploadingVlog(false)}
          onCreated={vlog => {
            setVlogs(current => [vlog, ...current]);
          }}
        />
      )}

      {editingProfile && (
        <EditProfileModal
          onClose={() => setEditingProfile(false)}
        />
      )}

    </main>
  );
}
