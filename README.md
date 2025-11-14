# Pet Care - Winter Pet Services Platform

## Overview
Pet Care is a modern web application designed to provide comprehensive winter care services for pets. The platform offers various specialized services to help pet owners take better care of their animals during the cold season.

## Key Features

- **Interactive Hero Slider**: Dynamic presentation of winter pet care services with smooth animations
- **Popular Winter Care Services**: Showcases featured pet care services with detailed information
- **Authentication System**: Secure user authentication using Firebase
- **Responsive Design**: Fully responsive layout that works seamlessly across all devices
- **Expert Vet Profiles**: Dedicated section featuring professional veterinarians
- **Customer Testimonials**: Real feedback from pet owners
- **Winter Care Tips**: Helpful information for pet owners during cold weather
- **Loading States**: Smooth loading transitions between page navigations
- **Toast Notifications**: User-friendly notifications for better UX

## Technologies Used

### Frontend Framework & Library
- React (v19.1.1)
- React Router DOM (v7.9.4)
- React Icons (v5.5.0)

### UI & Styling
- Tailwind CSS (v4.1.15)
- DaisyUI (v5.3.7)
- AOS (Animate On Scroll) (v2.3.4)
- Animate.css (v4.1.1)
- React Spring (v10.0.3)

### Authentication & Backend
- Firebase (v12.4.0)

### Development & Build Tools
- Vite (v7.1.7)
- ESLint (v9.36.0)

### Notification System
- React Toastify (v11.0.5)

## Project Structure
```
src/
  ├── components/      # Reusable components
  ├── Context/        # Authentication context
  ├── firebase/       # Firebase configuration
  ├── layouts/        # Layout components
  ├── pages/          # Page components
  └── routes/         # Route configurations
```

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your Firebase configuration in `.env.local`
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Live URL
https://pet-care-by-esteak-ahamed.netlify.app/

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## License
This project is licensed under the MIT License.
