Backend quick notes:
- copy .env.example to .env and set MONGO_URI and JWT_SECRET
- npm install
- npm run seed   # to import supplied CSVs into your MongoDB Atlas
- npm run dev    # starts server (requires nodemon)
- API endpoints require JWT token from /api/auth/login
- Default manager credentials: manager/manager123
