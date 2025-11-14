import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { sendPasswordResetEmail } from "firebase/auth";
import auth from "../../firebase/firebase.config";

const ForgetPassword = () => {
    const location = useLocation();
    const [email, setEmail] = useState("");

    // Pre-fill email from navigation state (if user came from Login page)
    useEffect(() => {
        const filledEmail = location.state?.email || "";
        setEmail(filledEmail);
    }, [location.state]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please enter your email address.");
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            toast.success("Password reset link sent! Redirecting to Gmail...");
            // redirect to Gmail after short delay
            setTimeout(() => {
                window.open("https://mail.google.com", "_blank");
            }, 1500);
        } catch (error) {
            toast.error("Failed to send reset email. Check your address again.");
        }
    };

    return (
        <div className="max-w-md mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center mb-6">Reset Password</h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-base-200 p-6 rounded-lg shadow"
            >
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="input input-bordered w-full"
                    required
                />
                <button type="submit" className="btn btn-primary w-full">
                    Reset Password
                </button>
            </form>

            <div className="text-center mt-6 text-sm text-gray-600">
                <p>
                    You’ll receive a reset link at your Gmail. After that, you can set a
                    new password.
                </p>
            </div>
        </div>
    );
};

export default ForgetPassword;
