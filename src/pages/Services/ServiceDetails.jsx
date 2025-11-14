import { useLoaderData } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

const ServiceDetails = () => {
    const service = useLoaderData(); 

    const [formData, setFormData] = useState({ name: "", email: "" });
    const [errors, setErrors] = useState({ name: "", email: "" });

    const validateName = (name) => /^[A-Za-z.\s]+$/.test(name);
    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (name === "name") {
            setErrors((prev) => ({
                ...prev,
                name: validateName(value) ? "" : "Name can only contain letters and dots.",
            }));
        }

        if (name === "email") {
            setErrors((prev) => ({
                ...prev,
                email: validateEmail(value) ? "" : "Invalid email format.",
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateName(formData.name) || !validateEmail(formData.email)) {
            toast.error("Please fix the form errors before submitting.");
            return;
        }

        toast.success("Service booked successfully!");
        setFormData({ name: "", email: "" });
        setErrors({ name: "", email: "" });
    };

    if (!service) {
        return (
            <div className="text-center text-xl text-error mt-20">
                Service not found.
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center">
                {service.serviceName}
            </h2>
            <div className="bg-base-200 p-6 rounded-lg shadow-md">
                <img
                    src={service.image}
                    alt={service.serviceName}
                    className="w-full h-64 object-cover rounded"
                />
                <div className="mt-6 space-y-2 text-lg">
                    <p>
                        <strong>Provider:</strong> {service.providerName}
                    </p>
                    <p>
                        <strong>Email:</strong> {service.providerEmail}
                    </p>
                    <p>
                        <strong>Category:</strong> {service.category}
                    </p>
                    <p>
                        <strong>Price:</strong> ${service.price}
                    </p>
                    <p>
                        <strong>Rating:</strong> {service.rating}
                    </p>
                    <p>
                        <strong>Slots Available:</strong> {service.slotsAvailable}
                    </p>
                    <p>
                        <strong>Description:</strong> {service.description}
                    </p>
                </div>
            </div>

            {/* Book Service Form */}
            <div className="mt-12 bg-base-100 p-6 rounded-lg shadow">
                <h3 className="text-2xl font-semibold mb-4">Book This Service</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="input input-bordered w-full"
                            required
                        />
                        {errors.name && (
                            <p className="text-error text-sm mt-1">{errors.name}</p>
                        )}
                    </div>
                    <div>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            className="input input-bordered w-full"
                            required
                        />
                        {errors.email && (
                            <p className="text-error text-sm mt-1">{errors.email}</p>
                        )}
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                        Book Now
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ServiceDetails;
