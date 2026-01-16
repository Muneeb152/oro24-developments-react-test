# ORO24 Mini Web App

A React web application for ORO24 Facilities Management with login, dashboard, and service browsing features.

## Setup

```bash
npm install
npm start
```

The app will open at http://localhost:3000

## Features

- User login with authentication
- Browse service categories
- View services by category
- Service detail pages
- Responsive design for mobile and desktop

## Tech Stack

- React 19
- React Router for navigation
- Axios for API calls
- CSS3 for styling

## Project Structure

```
src/
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   └── ServiceDetail.jsx
├── services/
│   └── api.js
└── assets/
```

## API Endpoints

- Login: `https://oro24world.com/api/customertoken/withoutOTP`
- Categories: `https://o24living.com/api/public/Services/GetServiceMaster`
- Services: `https://o24living.com/api/public/Services/GetMasterServices`
- Service Details: `https://o24living.com/api/public/Services/GetServiceDetails`

## Build

```bash
npm run build
```

Creates production build in the `build` folder.
