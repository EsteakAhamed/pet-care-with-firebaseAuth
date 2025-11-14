import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../Context/AuthProvider";
import { updateProfile } from "firebase/auth";

const Register = () => {
    const { createUser, signInWithGoogle } = useAuth();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        photoURL: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const validatePassword = (password) => {
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const isLongEnough = password.length >= 6;
        return hasUpper && hasLower && isLongEnough;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validatePassword(formData.password)) {
            setError(
                "Password must contain uppercase, lowercase and be at least 6 characters."
            );
            return;
        }

        try {
            const userCredential = await createUser(
                formData.email,
                formData.password
            );

            await updateProfile(userCredential.user, {
                displayName: formData.name,
                photoURL: formData.photoURL,
            });

            toast.success("Registered successfully!");
            navigate("/");
        } catch (err) {
            toast.error("Registration failed.");
            setError(err.message);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithGoogle();
            toast.success("Logged in with Google!");
            navigate("/");
        } catch (err) {
            toast.error("Google login failed.");
        }
    };

    return (
        <div className="max-w-md mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center mb-6">Sign Up</h2>
            <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-base-200 p-6 rounded-lg shadow"
            >
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="input input-bordered w-full"
                    required
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="input input-bordered w-full"
                    required
                />

                <input
                    type="text"
                    name="photoURL"
                    value={formData.photoURL}
                    onChange={handleChange}
                    placeholder="Photo URL"
                    className="input input-bordered w-full"
                />

                {/* Password field with eye toggle */}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="input input-bordered w-full pr-10"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>

                {error && <p className="text-error text-sm">{error}</p>}

                <button type="submit" className="btn btn-primary w-full">
                    Register
                </button>
            </form>

            <div className="mt-6 text-center">
                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                    <FaGoogle className="text-lg" />
                    Continue with Google
                </button>
                <p className="mt-4 text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="link link-hover text-primary">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
