# GigLink
INFR3120 Fall26 Project - Part 1 & Part 2 (Final Release)

GigLink is a gig board where people can post small local jobs (moving help, web stuff, cleaning, tutoring, etc.) and others can browse them. For Part 2 we added user accounts (register and login), protected the post/edit/delete pages so only logged in users can change gigs, built a separate Angular frontend, and deployed the backend and frontend on two different cloud providers.

## Live links
- Backend API (Render): https://giglink-backend-tocg.onrender.com/
- Frontend (Netlify): https://giglink-infr3120.netlify.app/
- Database: MongoDB Atlas

## What we added in Part 2
- User registration and login stored in MongoDB Atlas (passwords hashed with bcryptjs)
- Navbar switches automatically: shows Login when logged out, and Post a Gig + Logout when logged in
- Posting, editing, and deleting gigs require login on both the frontend (authGuard) and backend (JWT middleware)
- Search bar and category filter on the Browse Gigs page
- Custom GigLink SVG logo in the navbar (public/images/giglink-logo.svg)

## Built with / External libraries used
- Node.js + Express (express-generator): https://expressjs.com/
- EJS (used in Part 1 views): https://ejs.co/
- MongoDB Atlas & Mongoose: https://mongoosejs.com/
- bcryptjs (for hashing passwords): https://www.npmjs.com/package/bcryptjs
- jsonwebtoken (for login tokens): https://www.npmjs.com/package/jsonwebtoken
- cors (so Angular can connect to Express): https://www.npmjs.com/package/cors
- method-override (Part 1 PUT/DELETE forms): https://www.npmjs.com/package/method-override
- dotenv (loading .env variables): https://www.npmjs.com/package/dotenv
- Angular (frontend in the client folder): https://angular.dev/
- Font Awesome 6 (icons): https://fontawesome.com/

## How to run locally
Backend:
1. npm install
2. copy .env.example to .env and add your MONGODB_URI and JWT_SECRET
3. npm start
4. runs on http://localhost:3000

Frontend (Angular):
1. cd client
2. npm install
3. npm start
4. go to http://localhost:4200

## Note
The real .env with the MongoDB password and JWT secret is not pushed to github, its in .gitignore. Only .env.example is in the repo.

## Who did what

Part 1:
- Farhan: Express setup, full crud, database, deployment
- Musawer: project idea and documentation
- Hamza: testing and video presentation

Part 2:
- Musawer: User model, db config refactor, auth & protected API routes (JWT/bcrypt), Angular frontend (client/), search/filter, team logo, Render and Netlify deployment
- Farhan: MongoDB Atlas database management/credentials, backend API and CORS testing, reviewing gig routes integration
- Hamza: testing register/login/logout and protected edit/delete flows, UI and layout checks, slide deck and video presentation