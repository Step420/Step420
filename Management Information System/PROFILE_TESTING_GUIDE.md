# 🔍 Profile System - Testing & Debugging Guide

## Current Status

Your profile system has been updated with:
- ✅ Database integration
- ✅ Profile photo upload/delete
- ✅ Always-editable fields
- ✅ Sidebar integration
- ✅ Debug logging added

## 🐛 Debugging Steps

### Step 1: Check Browser Console

Open your browser's Developer Tools (F12) and check the Console tab for these messages:

**When Page Loads:**
```
[Sidebar] User data: {id: "1", name: "Dr. Stephen", email: "...", role: "doctor"}
[Sidebar] Fetching profile for ID: 1
[Sidebar] Profile data: {id: "1", name: "...", profile_photo: "data:image/..."}
[Sidebar] Setting photo
```

**When Opening Profile Page:**
```
[Profile] Stored user: {"id":"1","name":"..."}
[Profile] User ID: 1
[Profile] Fetched data: {id: "1", name: "...", profile_photo: "..."}
[Profile] Setting photo preview
```

### Step 2: Verify Database Schema

**Run the migration script:**
```
http://localhost/Management%20Information%20System/backend/update_profile_schema.php
```

**Expected output:**
```
✅ Column 'phone' added successfully
✅ Column 'address' added successfully
✅ Column 'department' added successfully
✅ Column 'specialty' added successfully
✅ Column 'profile_photo' added successfully
```

### Step 3: Test Profile API

**Test GET endpoint:**
```
http://localhost/Management%20Information%20System/backend/api/profile.php?id=1
```

**Expected response:**
```json
{
  "id": "1",
  "name": "Dr. Stephen",
  "email": "flam5437@gmail.com",
  "role": "doctor",
  "phone": null,
  "address": null,
  "department": null,
  "specialty": null,
  "profile_photo": null,
  "joined_at": "2024-12-16"
}
```

### Step 4: Test Profile Flow

1. **Login:**
   - Go to: `http://localhost:5173/login`
   - Login with your credentials
   - Check console for: `[Sidebar] User data: ...`

2. **Open Profile:**
   - Click your avatar in sidebar → "My Profile"
   - Or navigate to: `http://localhost:5173/profile`
   - Check console for: `[Profile] Fetched data: ...`

3. **Upload Photo:**
   - Click camera icon
   - Select an image (under 5MB)
   - Photo should preview immediately

4. **Fill Details:**
   - Enter name, phone, department, etc.
   - All fields are editable

5. **Save:**
   - Click "Save Changes"
   - Wait for "Saved!" message
   - Check console for: `Profile update event received`

6. **Check Sidebar:**
   - Look at sidebar profile section
   - Photo should appear (if uploaded)
   - Name should update

## 🔧 Troubleshooting

### Issue: Profile Photo Not Showing in Sidebar

**Check Console Logs:**
```
[Sidebar] User data: {...}  ← User ID present?
[Sidebar] Fetching profile for ID: X  ← API call made?
[Sidebar] Profile data: {...}  ← Data received?
[Sidebar] Setting photo  ← Photo being set?
```

**Possible Causes:**

1. **No User ID in localStorage**
   - Solution: Logout and login again
   - Check: `localStorage.getItem('user')` in console

2. **Database Migration Not Run**
   - Solution: Run `update_profile_schema.php`
   - Check: Database has `profile_photo` column

3. **No Photo Uploaded Yet**
   - Solution: Upload a photo first
   - Check: Profile page shows photo preview

4. **API Error**
   - Solution: Check backend is running (WAMP)
   - Check: Network tab shows 200 response

### Issue: Profile Data Not Loading

**Check:**
1. User is logged in
2. User ID exists in localStorage
3. Backend API is accessible
4. Database connection works

**Debug:**
```javascript
// In browser console:
localStorage.getItem('user')  // Should return user object
```

### Issue: Changes Not Saving

**Check Console:**
```
[Profile] Fetched data: {...}  ← Data loaded?
Error saving profile: ...  ← Any errors?
```

**Verify:**
1. Backend is running
2. Database is accessible
3. No CORS errors in console
4. API returns 200 status

## 📋 Complete Testing Checklist

### Database Setup
- [ ] WAMP server running
- [ ] Database migration executed
- [ ] `profile_photo` column exists
- [ ] Other profile columns exist

### Login Flow
- [ ] Can login successfully
- [ ] User data stored in localStorage
- [ ] User ID is present
- [ ] Sidebar shows user name

### Profile Page
- [ ] Page loads without errors
- [ ] Existing data displays
- [ ] All fields are editable
- [ ] Photo upload works
- [ ] Photo delete works
- [ ] Save button works
- [ ] Reset button works

### Sidebar Integration
- [ ] Profile photo displays (if uploaded)
- [ ] Fallback icon shows (if no photo)
- [ ] User name displays
- [ ] User role displays
- [ ] Updates after save

### API Endpoints
- [ ] GET `/api/profile.php?id=X` works
- [ ] PUT `/api/profile.php` works
- [ ] Returns correct data format
- [ ] Handles errors properly

## 🎯 Expected Behavior

### First Time User
1. Login → Sidebar shows default icon + name from login
2. Open Profile → All fields empty except name/email/role
3. Upload photo → Preview shows immediately
4. Fill details → All fields editable
5. Save → Success message appears
6. Check Sidebar → Photo appears, name updates

### Returning User
1. Login → Sidebar shows saved photo + name
2. Open Profile → All saved data displays
3. Edit any field → Changes immediately visible
4. Save → Updates persist
5. Sidebar → Reflects changes

## 🚀 Quick Test Script

Run this in browser console after login:

```javascript
// Check user data
console.log('User:', JSON.parse(localStorage.getItem('user')));

// Test API
fetch('http://localhost/Management%20Information%20System/backend/api/profile.php?id=1')
  .then(r => r.json())
  .then(d => console.log('Profile:', d));
```

## 📞 Next Steps

1. **Open browser console** (F12)
2. **Login to the application**
3. **Watch console logs**
4. **Navigate to profile page**
5. **Report what you see in console**

This will help identify exactly where the issue is!

## 🎨 Professional Flow Features

### Always Editable
- No "Edit" button needed
- All fields ready to type
- Immediate feedback
- Clear save/reset actions

### Data Persistence
- Loads existing data on mount
- Pre-fills all saved fields
- Smooth update flow
- No page reloads

### Visual Feedback
- Loading spinner
- Success animations
- Error messages
- Real-time updates

Your profile system is now set up for professional use! 🎉
