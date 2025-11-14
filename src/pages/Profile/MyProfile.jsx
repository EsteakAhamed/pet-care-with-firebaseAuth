import { useState } from "react";
import { useAuth } from "../../Context/AuthProvider";
import { updateProfile } from "firebase/auth";
import { toast } from "react-toastify";

const MyProfile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.displayName || "",
        photoURL: user?.photoURL || "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(user, {
                displayName: formData.name,
                photoURL: formData.photoURL,
            });
            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (error) {
            toast.error("Failed to update profile. Try again.");
        }
    };

    return (
        <div className="max-w-md mx-auto px-6 py-10">
            <h2 className="text-3xl font-bold text-center mb-6">My Profile</h2>

            <div className="bg-base-200 p-6 rounded-lg shadow-md text-center">
                <img
                    src={user?.photoURL || "https://via.placeholder.com/150"}
                    alt="Profile"
                    className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">{user?.displayName || "No Name"}</h3>
                <p className="text-gray-500">{user?.email}</p>

                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="btn btn-primary mt-6"
                    >
                        Update Profile
                    </button>
                )}
            </div>

            {/* Update form (visible when editing) */}
            {isEditing && (
                <form
                    onSubmit={handleUpdate}
                    className="bg-base-100 p-6 mt-6 rounded-lg shadow space-y-4"
                >
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="input input-bordered w-full"
                    />
                    <input
                        type="text"
                        name="photoURL"
                        value={formData.photoURL}
                        onChange={handleChange}
                        placeholder="Enter photo URL"
                        className="input input-bordered w-full"
                    />

                    {/* ✅ Fixed button layout */}
                    <div className="flex justify-center gap-4 mt-4">
                        <button type="submit" className="btn btn-primary w-1/2">
                            Save Changes
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="btn btn-outline w-1/2"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default MyProfile;
