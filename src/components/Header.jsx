import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../Context/AuthProvider';
import { toast } from 'react-toastify';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
    const { user, logOut } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logOut();
            toast.success('Logged out successfully');
        } catch (error) {
            toast.error('Logout failed');
        }
    };

    const navLinks = (
        <ul className="flex flex-col md:flex-row gap-2 md:gap-4">
            <li>
                <NavLink to="/" className={({ isActive }) => isActive ? "font-semibold text-primary" : "hover:text-primary"}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/services" className={({ isActive }) => isActive ? "font-semibold text-primary" : "hover:text-primary"}>
                    Services
                </NavLink>
            </li>
            {user && (
                <li>
                    <NavLink to="/my-profile" className={({ isActive }) => isActive ? "font-semibold text-primary" : "hover:text-primary"}>
                        My Profile
                    </NavLink>
                </li>
            )}
        </ul>
    );

    return (
        <header className="bg-base-100 shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-primary">🐾 PetCare</Link>

                <nav className="hidden md:flex items-center gap-6">
                    {navLinks}
                    {user ? (
                        <div className="flex items-center gap-3">
                            <div className="relative group">
                                <img
                                    src={user?.photoURL || 'https://i.ibb.co/2kR0N6r/avatar.png'}
                                    alt="avatar"
                                    className="w-10 h-10 rounded-full border-2 border-primary cursor-pointer"
                                />
                                <span className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 text-sm bg-base-200 rounded shadow opacity-0 group-hover:opacity-100 transition">
                                    {user?.displayName || 'User'}
                                </span>
                            </div>
                            <button onClick={handleLogout} className="btn btn-sm btn-outline btn-error">Logout</button>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login" className="btn btn-sm btn-outline btn-primary">Login</Link>
                            <Link to="/register" className="btn btn-sm btn-outline btn-secondary">Register</Link>
                        </div>
                    )}
                </nav>

                <button className="md:hidden text-xl" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {menuOpen && (
                <nav className="md:hidden px-4 pb-4 flex flex-col gap-2">
                    {navLinks}
                    {user ? (
                        <div className="flex items-center gap-3 mt-2">
                            <img
                                src={user?.photoURL || 'https://i.ibb.co/2kR0N6r/avatar.png'}
                                alt="avatar"
                                className="w-10 h-10 rounded-full border-2 border-primary"
                            />
                            <span>{user?.displayName || 'User'}</span>
                            <button onClick={handleLogout} className="btn btn-sm btn-outline btn-error ml-auto">Logout</button>
                        </div>
                    ) : (
                        <div className="flex gap-2 mt-2">
                            <Link to="/login" className="btn btn-sm btn-outline btn-primary">Login</Link>
                            <Link to="/register" className="btn btn-sm btn-outline btn-secondary">Register</Link>
                        </div>
                    )}
                </nav>
            )}
        </header>
    );
};

export default Header;