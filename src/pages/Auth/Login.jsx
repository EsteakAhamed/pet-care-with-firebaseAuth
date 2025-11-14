import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../Context/AuthProvider";

const Login = () => {
    const { signIn, signInWithGoogle } = useAuth();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signIn(formData.email, formData.password);
            toast.success("Logged in successfully!");
            navigate(from, { replace: true });
        } catch (err) {
            setError("Invalid email or password.");
            toast.error("Login failed. Please check your credentials.");
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithGoogle();
            toast.success("Logged in with Google!");
            navigate(from, { replace: true });
        } catch (err) {
            toast.error("Google login failed.");
        }
    };

    return (
        <div className="max-w-md mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
            <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-base-200 p-6 rounded-lg shadow"
            >
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="input input-bordered w-full"
                    required
                />

                {/* Password field with eye toggle */}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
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

                <div className="flex justify-between items-center text-sm">
                    <Link
                        to="/forget-password"
                        state={{ email: formData.email }}
                        className="link link-hover text-primary"
                    >
                        Forgot Password?
                    </Link>
                    <Link to="/register" className="link link-hover text-primary">
                        New here? Sign up
                    </Link>
                </div>

                <button type="submit" className="btn btn-primary w-full">
                    Login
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
            </div>
        </div>
    );
};

export default Login;
