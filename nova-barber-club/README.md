# NOVA BARBER CLUB

## Project Overview
NOVA BARBER CLUB is a web application designed for a barber shop that allows users to register, log in, and contact the shop. The application features a user-friendly interface built with React and styled using Bootstrap.

## Features
- **User Registration**: Users can create an account by providing their name, email, and password.
- **User Login**: Registered users can log in using their email and password.
- **Contact Form**: Users can send messages to the barber shop through a contact form.
- **Protected Routes**: Certain routes are protected and require authentication to access.
- **Responsive Design**: The application is designed to be responsive and visually appealing on various devices.

## Project Structure
```
nova-barber-club
├── src
│   ├── components
│   │   ├── RegisterForm.jsx
│   │   ├── LoginForm.jsx
│   │   ├── ContactForm.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── routes.jsx
│   └── index.js
├── package.json
├── README.md
└── .gitignore
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd nova-barber-club
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
To start the application, run:
```
npm start
```
This will launch the application in your default web browser.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.