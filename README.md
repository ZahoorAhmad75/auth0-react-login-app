# Auth0 React Login App

A simple React + Vite app that implements **Login and Signup** using **Auth0 Universal Login**.

I built this project to learn **authentication and access management (IAM)** with Auth0.

## Features

- Login and Signup buttons with a clean, centered UI
- Secure authentication handled by Auth0 (the app never sees the user's password)
- Signup screen opens directly using `screen_hint: "signup"`
- Redirect back to the app after successful login

## Tech Stack

- React
- Vite
- Auth0 React SDK (`@auth0/auth0-react`)
- HTML, CSS, JavaScript

## How It Works

1. The user clicks **Login** or **Signup**.
2. The app calls `loginWithRedirect()` and sends the user to the Auth0 Universal Login page.
3. The user enters their credentials on the Auth0 page.
4. After successful authentication, Auth0 redirects the user back to the app (callback URL).
5. The Auth0 SDK exchanges the returned code for tokens using the Authorization Code Flow with PKCE.

## Auth0 Setup

1. Create an Auth0 account and a tenant.
2. Create a new application of type **Single Page Application**.
3. In the application settings, set these to `http://localhost:5173`:
   - Allowed Callback URLs
   - Allowed Logout URLs
   - Allowed Web Origins

## Getting Started

1. Clone the repository:
   git clone https://github.com/ZahoorAhmad75/auth0-react-login-app.git
2. Go to the project folder:
   cd auth0-react-login-app
3. Install the dependencies:
   npm install
4. Open `src/main.jsx` and replace the Auth0 `domain` and `clientId` with your own values.
5. Start the app:
   npm run dev
6. Open http://localhost:5173 in your browser.

## What I Learned

- The difference between authentication and authorization
- How Universal Login and the redirect flow work
- What a Single Page Application is and why callback URLs are needed
- How to configure an Auth0 application and tenant

## Author

Zahoor Ahmad
GitHub: https://github.com/ZahoorAhmad75
