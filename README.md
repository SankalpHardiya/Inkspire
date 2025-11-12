# 📝 Inkspire

A beautiful, minimalist full-stack web application for sharing and discovering meaningful quotes.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-blue?style=flat-square)

## 🌐 Live Demo

**Frontend**: [https://quotesapp-frontend-v2.netlify.app](https://quotesapp-frontend-v2.netlify.app)

**Backend API**: [https://inkspire-qu93.onrender.com](https://inkspire-qu93.onrender.com)

> ⚠️ **Note**: Backend is hosted on Render free tier and may take 30-50 seconds to wake up on first request.

## ✨ Features

- 🔐 **User Authentication** - Secure signup/login with JWT
- ✍️ **Create Quotes** - Share your favorite quotes with the community
- ❤️ **Like System** - Show appreciation for inspiring quotes
- 📊 **User Dashboard** - Personal stats and quote management
- 🎨 **Clean Design** - Minimalist UI with smooth animations
- 🔄 **Auto-Rotating Spotlight** - Featured quotes with smoke transition effect

## 🛠 Tech Stack

### Frontend
- Next.js 14 (React Framework)
- TypeScript
- Custom CSS (No framework)
- Axios for API calls

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL (Supabase)
- JWT Authentication
- bcrypt for password hashing


## 🌟 Key Features Explained

### Quote Spotlight
The landing page features an auto-rotating quote spotlight that cycles through community quotes every 10 seconds with a smooth smoke dissolve transition effect.

### User Dashboard
- View personal statistics (total quotes, total likes)
- Create, edit, and delete your own quotes
- Switch between "All Quotes" and "My Quotes" views
- Like/unlike quotes from other users

### Authentication
Secure JWT-based authentication with:
- Password hashing using bcrypt
- Role-based access control (User/Admin)
- Protected routes and API endpoints

## 🔧 Deployment

### Backend (Render)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Frontend (Netlify)
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Login: `netlify login`
3. Deploy: `netlify deploy --prod --build`

## 📝 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user (protected)

### Quotes
- `GET /quotes` - Get all quotes
- `POST /quotes` - Create quote (protected)
- `GET /quotes/my-quotes` - Get user's quotes (protected)
- `PUT /quotes/:id` - Update quote (protected)
- `DELETE /quotes/:id` - Delete quote (protected)
- `POST /quotes/:id/like` - Toggle like (protected)
- `GET /quotes/stats` - Get user stats (protected)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React Framework
- [Supabase](https://supabase.com/) - Database & Authentication
- [Render](https://render.com/) - Backend Hosting
- [Netlify](https://netlify.com/) - Frontend Hosting

---

⭐ Star this repo if you find it helpful!

**Built with ❤️ using Next.js and Node.js**
