# API Contracts & Integration Guide

## Current Implementation Status
- ✅ Frontend fully functional with mock data
- ⏳ Backend not yet implemented
- 📝 This document serves as the integration protocol

## Mock Data Location
`/app/frontend/src/data/mock.js`

### Mock Data Structure:
```javascript
portfolioData = {
  personal: {
    name, title, tagline, bio, email, location, availability
  },
  projects: [
    { id, title, description, category, year, image, tags }
  ],
  skills: [
    { category, items: [] }
  ],
  social: {
    github, linkedin, twitter, dribbble
  }
}
```

## Proposed Backend API Endpoints

### 1. Personal Information
**GET** `/api/portfolio/personal`
- Returns personal profile data
- Used in: Hero section, About section, Contact section

**PUT** `/api/portfolio/personal`
- Update personal information
- Admin only endpoint

### 2. Projects
**GET** `/api/portfolio/projects`
- Returns all projects
- Optional query params: `category`, `limit`
- Used in: Projects section

**POST** `/api/portfolio/projects`
- Create new project
- Admin only endpoint

**PUT** `/api/portfolio/projects/:id`
- Update existing project
- Admin only endpoint

**DELETE** `/api/portfolio/projects/:id`
- Delete project
- Admin only endpoint

### 3. Skills
**GET** `/api/portfolio/skills`
- Returns all skill categories and items
- Used in: Skills section

**PUT** `/api/portfolio/skills`
- Update skills data
- Admin only endpoint

### 4. Social Links
**GET** `/api/portfolio/social`
- Returns social media links
- Used in: About section, Footer

**PUT** `/api/portfolio/social`
- Update social links
- Admin only endpoint

### 5. Contact Form
**POST** `/api/contact`
- Submit contact form
- Fields: name, email, message
- Used in: Contact section (if form is added)

## MongoDB Collections

### Collection: `portfolio_personal`
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  tagline: String,
  bio: String,
  email: String,
  location: String,
  availability: String,
  updated_at: DateTime
}
```

### Collection: `portfolio_projects`
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  year: String,
  image: String,
  tags: [String],
  created_at: DateTime,
  updated_at: DateTime,
  order: Number
}
```

### Collection: `portfolio_skills`
```javascript
{
  _id: ObjectId,
  category: String,
  items: [String],
  order: Number,
  updated_at: DateTime
}
```

### Collection: `portfolio_social`
```javascript
{
  _id: ObjectId,
  platform: String,
  url: String,
  updated_at: DateTime
}
```

### Collection: `contact_messages`
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  message: String,
  submitted_at: DateTime,
  read: Boolean
}
```

## Frontend Integration Steps

1. **Create API Service Layer**
   - Create `/app/frontend/src/services/api.js`
   - Add functions to call each backend endpoint
   - Use BACKEND_URL from environment variables

2. **Update Components**
   - Replace mock data imports with API calls
   - Add loading states
   - Add error handling
   - Implement retry logic if needed

3. **Remove Mock Data**
   - Delete mock.js file after successful integration
   - Or keep for development/testing purposes

## Authentication (Future Enhancement)
- Add admin login functionality
- Protect PUT, POST, DELETE endpoints
- Use JWT tokens for authentication

## Notes
- All API routes MUST use `/api` prefix for Kubernetes routing
- Frontend uses `process.env.REACT_APP_BACKEND_URL` for API calls
- Backend runs on internal port 8001
- All timestamps should be in UTC
