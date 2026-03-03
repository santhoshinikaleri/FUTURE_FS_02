# Mini CRM - Customer Relationship Management System

A modern, full-stack CRM web application built with **React**, **Node.js**, **Express**, and **MongoDB**. This application helps manage client leads generated from website contact forms with a beautiful, professional UI featuring glassmorphism, gradients, and smooth animations.

![Mini CRM](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-ISC-green)

## 🚀 Features

### 🔐 Authentication
- Secure JWT-based admin login
- Password hashing with bcrypt
- Protected routes and middleware
- Session management

### 📊 Lead Management
- **Create** leads from contact forms
- **Read** and list all leads in dashboard
- **Update** lead status (New → Contacted → Converted)
- **Delete** leads with confirmation
- Search leads by name or email
- Filter leads by status
- Add and edit follow-up notes

### 📈 Dashboard Features
- Real-time statistics cards:
  - Total Leads
  - New Leads
  - Contacted Leads
  - Converted Leads
- Professional lead table with sorting
- Status update dropdown
- Lead details modal
- Add notes modal popup
- Empty state UI

### 🎨 Modern UI/UX
- **Gradient background** theme
- **Glassmorphism** cards with soft shadows
- **Google Fonts** (Inter) for clean typography
- **Smooth hover effects** and animations
- **Rounded cards** and buttons
- **Responsive design** (Mobile + Tablet + Desktop)
- **Animated transitions** (fade-in, hover scale)
- **Professional color palette**:
  - Primary: #4F46E5
  - Secondary: #6366F1
  - Accent: #22D3EE
- **Status badges** with colors:
  - New → Blue
  - Contacted → Orange
  - Converted → Green

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **HTML5** & **CSS3** - Structure and styling
- **JavaScript (ES6+)** - Modern JavaScript
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB

### Security & Authentication
- **JWT** (JSON Web Tokens) - Authentication
- **bcrypt.js** - Password hashing
- **express-validator** - Input validation

## 📁 Project Structure

```
mini-crm/
│
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── StatsCard.js
│   │   │   ├── StatsCard.css
│   │   │   ├── LeadTable.js
│   │   │   ├── LeadTable.css
│   │   │   ├── LeadModal.js
│   │   │   ├── LeadModal.css
│   │   │   ├── AddLeadModal.js
│   │   │   ├── AddLeadModal.css
│   │   │   ├── Toast.js
│   │   │   └── Toast.css
│   │   ├── context/          # React Context
│   │   │   └── AuthContext.js
│   │   ├── pages/            # Page components
│   │   │   ├── Login.js
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.js
│   │   │   └── Dashboard.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── server/                    # Node.js backend
│   ├── config/
│   │   └── db.js             # Database configuration
│   ├── models/
│   │   ├── Admin.js          # Admin model
│   │   └── Lead.js           # Lead model
│   ├── routes/
│   │   ├── authRoutes.js     # Authentication routes
│   │   └── leadRoutes.js     # Lead CRUD routes
│   ├── middleware/
│   │   └── authMiddleware.js # JWT verification
│   ├── server.js             # Main server file
│   ├── .env                  # Environment variables
│   └── package.json
│
├── package.json              # Root package.json
└── README.md                 # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin (initial setup)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin info (Protected)

### Leads
- `GET /api/leads` - Get all leads (Protected)
- `GET /api/leads/stats` - Get lead statistics (Protected)
- `GET /api/leads/:id` - Get single lead (Protected)
- `POST /api/leads` - Create new lead (Public/Protected)
- `PUT /api/leads/:id` - Update lead (Protected)
- `DELETE /api/leads/:id` - Delete lead (Protected)

## 🚦 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd mini-crm
```

2. **Install dependencies for both client and server**
```bash
npm run install-all
```

Or install separately:
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. **Set up environment variables**

Edit `server/.env` file with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/mini-crm
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

For **MongoDB Atlas**, use your connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/mini-crm
```

4. **Start MongoDB**

If using local MongoDB:
```bash
mongod
```

### Running the Application

#### Development Mode (Concurrent)
Run both client and server simultaneously:
```bash
npm run dev
```

#### Run Separately

**Backend Server:**
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

**Frontend Client:**
```bash
cd client
npm start
```
Client runs on: `http://localhost:3000`

### First Time Setup

1. Open your browser and go to `http://localhost:3000`
2. Click on **Register** to create your admin account
3. Fill in:
   - Name
   - Email
   - Password (minimum 6 characters)
4. Click **Create Account**
5. You'll be automatically logged in to the dashboard

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `client/build` folder.

## 📝 Usage Guide

### Admin Login
1. Navigate to the login page
2. Enter your email and password
3. Click **Login**

### Managing Leads

#### View All Leads
- Dashboard displays all leads in a table format
- Each lead shows: Name, Email, Phone, Source, Status, Created Date

#### Add New Lead
1. Click **+ Add New Lead** button
2. Fill in the lead details:
   - Name (required)
   - Email (required)
   - Phone (optional)
   - Source (Website/LinkedIn/Referral/Other)
   - Notes (optional)
3. Click **Add Lead**

#### Update Lead Status
- Use the status dropdown in the table to change lead status
- Options: New, Contacted, Converted
- Changes are saved automatically

#### View Lead Details
1. Click **👁️ View** button on any lead
2. Modal opens with full lead information
3. You can:
   - View all details
   - Update status using quick buttons
   - Add/edit notes
   - Delete lead

#### Search & Filter
- **Search**: Type in the search box to filter by name or email
- **Filter**: Use the status dropdown to filter by status (All/New/Contacted/Converted)

#### Delete Lead
1. Click **View** on a lead
2. Click **🗑️ Delete Lead** button
3. Confirm the deletion

## 🎨 Customization

### Change Color Scheme
Edit the CSS variables in `client/src/index.css`:

```css
:root {
  --primary: #4F46E5;        /* Primary color */
  --secondary: #6366F1;      /* Secondary color */
  --accent: #22D3EE;         /* Accent color */
  --success: #10B981;        /* Success color */
  --warning: #F59E0B;        /* Warning color */
  --error: #EF4444;          /* Error color */
}
```

### Modify Gradient Background
Edit the gradient in `client/src/index.css` and page CSS files:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcrypt before storage
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Middleware to verify JWT tokens
- **Input Validation**: Server-side validation using express-validator
- **CORS Enabled**: Cross-Origin Resource Sharing configured
- **Environment Variables**: Sensitive data stored in .env file

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- **Desktop** (1920px and above)
- **Laptop** (1024px - 1919px)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running. Start it with `mongod` command.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change the PORT in `.env` file or kill the process using that port.

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: Run `npm install` in both server and client directories.

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Make sure the backend server is running and CORS is properly configured.

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
1. Create account on hosting platform
2. Connect your repository
3. Set environment variables in platform settings
4. Deploy

### Frontend (Vercel/Netlify)
1. Build the production version: `npm run build`
2. Deploy the `client/build` folder
3. Set environment variables if needed

### Database (MongoDB Atlas)
1. Create free cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in production environment

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created with ❤️ for efficient lead management

## 🙏 Acknowledgments

- React.js team for the amazing library
- Express.js for the robust backend framework
- MongoDB for the flexible database
- All open-source contributors

## 📧 Support

If you encounter any issues or have questions, please create an issue in the repository.

---

**Happy Lead Managing! 🎉**
