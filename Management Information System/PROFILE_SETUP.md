# Profile Feature Setup Instructions

## Overview
A comprehensive profile management feature has been added to the Management Information System. Users can now:
- Upload and update their profile photo
- Edit personal details (name, phone, address, department, specialty)
- View their account information

## Database Setup

### Step 1: Run the Database Migration
To add the required profile fields to your database, you need to run the migration script:

1. Open your web browser
2. Navigate to: `http://localhost/Management%20Information%20System/backend/update_profile_schema.php`
3. You should see a success message indicating that the following columns have been added to the `hospital_users` table:
   - `phone` (VARCHAR2(20))
   - `address` (VARCHAR2(500))
   - `department` (VARCHAR2(100))
   - `specialty` (VARCHAR2(100))
   - `profile_photo` (CLOB)

**Note:** The migration script is safe to run multiple times. It will skip columns that already exist.

## Features

### Profile Page (`/profile`)
- **Photo Upload**: Click the camera icon to upload a profile photo (max 5MB, JPG/PNG/GIF)
- **Editable Fields**:
  - Full Name
  - Phone Number
  - Address
  - Department
  - Specialty
- **Read-Only Fields**:
  - Email (cannot be changed from profile page)
  - Role (assigned by admin)
  - Member Since (join date)

### Navigation
- Access your profile by clicking on your avatar in the sidebar
- Select "My Profile" from the dropdown menu
- Or navigate directly to `/profile`

## API Endpoints

### GET `/api/profile.php?id={userId}`
Fetches the complete profile for a user.

**Response:**
```json
{
  "id": "1",
  "name": "Dr. Stephen",
  "email": "flam5437@gmail.com",
  "role": "doctor",
  "phone": "+1234567890",
  "address": "123 Medical Street",
  "department": "Cardiology",
  "specialty": "Interventional Cardiology",
  "profile_photo": "data:image/jpeg;base64,...",
  "joined_at": "2024-12-16"
}
```

### PUT `/api/profile.php`
Updates user profile information.

**Request Body:**
```json
{
  "id": "1",
  "name": "Dr. Stephen Updated",
  "phone": "+1234567890",
  "address": "456 Hospital Avenue",
  "department": "Cardiology",
  "specialty": "Interventional Cardiology",
  "profile_photo": "data:image/jpeg;base64,..."
}
```

**Response:**
```json
{
  "message": "Profile updated successfully"
}
```

## Technical Details

### Frontend Components
- **Location**: `frontend/src/features/profile/Profile.tsx`
- **Features**:
  - Image upload with base64 encoding
  - File size validation (max 5MB)
  - File type validation (images only)
  - Edit/View mode toggle
  - Auto-save to localStorage for name updates

### Backend API
- **Location**: `backend/api/profile.php`
- **Methods**: GET, PUT
- **Database**: Oracle Database with OCI8 driver

### Photo Storage
Profile photos are stored as base64-encoded strings in the database (CLOB field). This approach:
- ✅ Simplifies deployment (no file system permissions needed)
- ✅ Works well for small to medium-sized images
- ⚠️ For production with many users, consider using a file storage service

## Troubleshooting

### Database Migration Issues
If you encounter errors running the migration:
1. Check that your Oracle database is running
2. Verify database credentials in `backend/db.php`
3. Ensure you have proper permissions to alter tables

### Profile Photo Not Displaying
1. Check browser console for errors
2. Verify the image is under 5MB
3. Ensure the image is a valid format (JPG, PNG, GIF)
4. Check that the base64 string is being saved correctly in the database

### API Errors
1. Verify CORS headers are set correctly in `profile.php`
2. Check that the frontend URL matches the CORS origin
3. Ensure the user ID is being passed correctly

## Future Enhancements
- [ ] Crop/resize images before upload
- [ ] Support for multiple photo formats
- [ ] Profile photo gallery
- [ ] Social media links
- [ ] Bio/About section
- [ ] Privacy settings
