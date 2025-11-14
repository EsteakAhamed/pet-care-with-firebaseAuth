import { useLoaderData, Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const Services = () => {
    const services = useLoaderData();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center mb-8">All Winter Care Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map(service => (
                    <div key={service.serviceId} className="card bg-base-200 shadow-md">
                        <figure>
                            <img src={service.image} alt={service.serviceName} className="h-56 w-full object-cover" />
                        </figure>
                        <div className="card-body">
                            <h3 className="card-title">{service.serviceName}</h3>
                            <p className="text-sm text-gray-500">{service.category}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <FaStar className="text-yellow-400" />
                                <span>{service.rating}</span>
                            </div>
                            <p className="font-semibold text-lg mt-2">${service.price}</p>
                            <div className="card-actions justify-end mt-4">
                                <Link to={`/services/${service.serviceId}`} className="btn btn-primary btn-sm">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
