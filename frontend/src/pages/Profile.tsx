import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import VlogCard from "../components/VlogCard";
import defaultAvatar from "../assets/default-avatar.png"
import "./Profile.css";

const API_URL = import.meta.env.VITE_API_URL;

const mockVlogs = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  title: "TITLUTITLUTITLUTITLU",
  views: 15
}));

export default function Profile() {
  const { user, loading } = useAuth();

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
              src={user.avatar ? `${API_URL}/api/users/${user._id}/avatar` : defaultAvatar}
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

              <button className="edit_profile_button">
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        <div className="profile_content">
          <div className="profile_toolbar">
            <button className="create_post_button">
              Create Post
            </button>

            <h2 className="profile_vlogs_title">
              My Vlogs
            </h2>

            <button className="filter_button">
              Filters
            </button>
          </div>

          <div className="vlog_grid">
            {mockVlogs.map(vlog => (
              <VlogCard
                key={vlog.id}
                title={vlog.title}
                views={vlog.views}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
