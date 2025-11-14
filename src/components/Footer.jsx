import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-base-200 text-base-content py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
                    <p>Email: <a href="mailto:support@petcare.com" className="link link-hover">support@petcare.com</a></p>
                    <p>Phone: <a href="tel:+8801234567890" className="link link-hover">+880 1234 567890</a></p>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
                    <div className="flex justify-center md:justify-start gap-4 text-xl">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary"><FaFacebookF /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary"><FaTwitter /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary"><FaInstagram /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary"><FaLinkedin /></a>
                    </div>
                </div>

                {/* Privacy Policy */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Legal</h3>
                    <Link to="/privacy-policy" className="link link-hover">Privacy Policy</Link>
                    <p className="mt-2 text-sm text-gray-500">© {new Date().getFullYear()} PetCare. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;