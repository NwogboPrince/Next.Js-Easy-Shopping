

## Getting Started
🛒 Easy Shopping – Login & Registration System
A full-stack authentication system built with Next.js, Bootstrap, NextAuth, NextAPI, and MongoDB. This project provides a clean and secure login/register interface for users, designed to be scalable and production-ready.

🚀 Features
🔐 Secure login and registration using NextAuth

📦 Backend API routes with NextAPI

🗄️ Persistent user data with MongoDB

🎨 Responsive UI built with Bootstrap

📧 Email/password authentication

🧾 Form validation and error handling

🧠 Session management and protected routes

🧰 Tech Stack
Frontend	Backend	Auth	Database
Next.js	NextAPI	NextAuth	MongoDB
Bootstrap	Node.js	JWT (via NextAuth)	Mongoose
📦 Installation
bash
# Clone the repository
git clone https://github.com/yourusername/easy-shopping-auth.git
cd easy-shopping-auth

# Install dependencies
npm install

# Create environment variables
cp .env.example .env.local
🔑 Environment Variables
Update .env.local with your credentials:

env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
🧪 Running Locally
bash
npm run dev
Visit http://localhost:3000 to view the app.

🧑‍💻 Usage
Register a new account with email and password.

Login using your credentials.

Access protected pages only when authenticated.

Logout securely.


🛡️ Security Notes
Passwords are hashed using bcrypt.

Sessions are managed securely via NextAuth.

MongoDB stores user credentials with encryption.

📌 Future Improvements
Add OAuth providers (Google, GitHub)

Email verification and password reset

Role-based access control

Admin dashboard e.t.c

📄 License
This project is licensed under the MIT License.


First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
