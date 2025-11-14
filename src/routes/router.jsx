import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Services from "../pages/Services/Services";
import ServiceDetails from "../pages/Services/ServiceDetails";
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";
import MyProfile from "../pages/Profile/MyProfile";
import ForgetPassword from "../pages/Auth/ForgetPassword";
import PrivateRoute from "../components/PrivateRoute";
import ErrorPage from "../pages/ErrorPage/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
            { path: "/", element: <Home /> },

            // All Services Page
            {
                path: "/services",
                element: <Services />,
                loader: async () => {
                    const res = await fetch("/Data/winterPetServices.json");
                    if (!res.ok) throw new Error("Failed to load services");
                    return res.json();
                },
            },

            // Single Service Details (Private)
            {
                path: "/services/:id",
                element: (
                    <PrivateRoute>
                        <ServiceDetails />
                    </PrivateRoute>
                ),
                loader: async ({ params }) => {
                    const res = await fetch("/Data/winterPetServices.json");
                    if (!res.ok) throw new Error("Failed to load service details");
                    const data = await res.json();
                    return data.find((s) => String(s.serviceId) === params.id);
                },
            },

            // Private Profile Route
            {
                path: "/my-profile",
                element: (
                    <PrivateRoute>
                        <MyProfile />
                    </PrivateRoute>
                ),
            },
        ],
    },

    // Public Auth Routes
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "/forget-password", element: <ForgetPassword /> },
]);

export default router;
