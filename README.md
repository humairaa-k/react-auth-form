React Registration & Login Form with React Hook Form + Yup Validation
Overview

⚡ This project was completed as a **Week 5 assignment** for a React course. It demonstrates form handling, validation, and UI best practices using React Hook Form and Yup.

The project demonstrates:

Controlled forms with React Hook Form

Validation using Yup schemas

Conditional error messages

Password visibility toggle

Terms & Conditions checkbox validation

Success feedback on submission

Switching between Register and Login forms

Features
Register Form

Full Name: required, minimum 3 characters

Email: required, must be a valid email

Password: required, minimum 8 characters, at least 1 number

Confirm Password: must match password

Terms & Conditions: must be checked to submit

Shows error messages for invalid inputs

Displays “Registration Successful!” on successful submission

Password visibility toggle

Login Form

Email: required, must be valid

Password: required, minimum 6 characters

Shows error messages for invalid inputs

Password visibility toggle

Displays a success message on submission

Common

Clean Tailwind CSS UI

Responsive design

Switch between Login and Register forms

Technologies Used

React – Frontend framework

React Hook Form – Form handling

Yup – Schema validation

Tailwind CSS – Styling

JavaScript ES6+

Installation

Clone the repository:

git clone https://github.com/humairaa-k/react-auth-form.git


Install dependencies:

npm install


Start the development server:

npm start


Open http://localhost:3000
 in your browser.

Project Structure
src/
├─ components/
│  ├─ RegisterForm.jsx
│  ├─ LoginForm.jsx
├─ validations/
│  ├─ registerSchema.js
│  ├─ loginSchema.js
├─ App.jsx
└─ index.js


components/ – Contains the React form components

validations/ – Yup schemas for form validation

App.jsx – Main component handling form switching

Usage

Open the app in your browser

Switch between Login and Register forms

Fill the form fields and see real-time validation

Check/uncheck the Terms & Conditions checkbox

Submit the form to see success messages and logged form data in the console

Notes

No backend or database is connected; form data is logged in the browser console.

Designed as a frontend practice project for React form handling and validation.
