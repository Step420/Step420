# 🔧 Profile Photo Not Showing - Fix Guide

## Issue
Profile photo is not displaying in the sidebar even after uploading.

## Root Cause
Oracle CLOB fields require special handling when reading data. The profile_photo field needs to be explicitly loaded from the LOB object.

## ✅ Fixes Applied

### 1. Updated Profile API (`profile.php`)
- ✅ Added CLOB handling for `profile_photo` field
- ✅ Properly reads LOB content using `->load()`
- ✅ Added error logging for debugging

### 2. Added Debug Logging
- ✅ Console logs in Sidebar component
- ✅ Console logs in Profile component
- ✅ Server-side logs in profile API

## 🧪 Testing Steps

### Step 1: Test the Profile API Directly

**Open this URL in your browser:**
```
http://localhost/Management%20Information%20System/backend/test_profile_photo.php?id=1
```

**Expected output if photo exists:**
```
Testing profile photo for user ID: 1

User found: Dr. Stephen
Email: flam5437@gmail.com
Profile photo is a CLOB object
Photo data length: 50000 bytes
Photo data starts with: data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAA...

✅ Profile photo EXISTS and is readable!
```

**If you see "❌ No profile photo found":**
- You need to upload a photo first
- Go to profile page and upload an image

### Step 2: Check Browser Console

**Open Developer Tools (F12) → Console tab**

**When page loads, you should see:**
```
[Sidebar] User data: {id: "1", name: "Dr. Stephen", email: "...", role: "doctor"}
[Sidebar] Fetching profile for ID: 1
[Sidebar] Profile data: {id: "1", name: "Dr. Stephen", profile_photo: "data:image/jpeg;base64,..."}
[Sidebar] Setting photo
```

**If you see `profile_photo: null` or `profile_photo: ""`:**
- Photo hasn't been uploaded yet
- Upload a photo from the profile page

### Step 3: Upload a Photo

1. **Navigate to Profile:**
   ```
   http://localhost:5173/profile
   ```

2. **Click the camera icon** (blue button on photo)

3. **Select an image:**
   - Must be under 5MB
   - JPG, PNG, or GIF format

4. **Verify preview shows**

5. **Click "Save Changes"**

6. **Check console for:**
   ```
   [Profile] Fetched data: {...}
   Profile update event received: {name: "...", profile_photo: "data:image/..."}
   ```

7. **Look at sidebar** - photo should appear!

### Step 4: Verify Database

**Check if photo was saved:**
```
http://localhost/Management%20Information%20System/backend/test_profile_photo.php?id=YOUR_USER_ID
```

Replace `YOUR_USER_ID` with your actual user ID (usually 1).

## 🐛 Troubleshooting

### Issue: Console shows `profile_photo: null`

**Cause:** No photo uploaded yet

**Solution:**
1. Go to profile page
2. Upload a photo
3. Click Save Changes
4. Refresh the page

### Issue: Console shows `profile_photo: ""` (empty string)

**Cause:** Photo was deleted or failed to save

**Solution:**
1. Upload a new photo
2. Make sure file is under 5MB
3. Check browser console for errors during upload
4. Try again

### Issue: Photo uploads but doesn't show in sidebar

**Cause:** Sidebar not refreshing or event not firing

**Solution:**
1. Hard refresh the page (Ctrl+F5)
2. Check console for `[Sidebar] Setting photo` message
3. Verify `profileUpdated` event is dispatched
4. Try logging out and back in

### Issue: `OCI-Lob` error in console

**Cause:** CLOB not being read properly

**Solution:**
- ✅ Already fixed in the updated `profile.php`
- Clear browser cache
- Hard refresh (Ctrl+F5)

### Issue: API returns error

**Check WAMP logs:**
1. Open WAMP tray icon
2. Click "PHP" → "PHP error log"
3. Look for `[Profile API]` messages
4. Share any errors you see

## 📋 Complete Checklist

### Database
- [ ] WAMP server is running
- [ ] Database migration executed (`update_profile_schema.php`)
- [ ] `profile_photo` column exists (CLOB type)
- [ ] Test script shows photo exists

### Frontend
- [ ] User is logged in
- [ ] User ID exists in localStorage
- [ ] Console shows `[Sidebar] User data`
- [ ] Console shows `[Sidebar] Profile data`
- [ ] No errors in console

### Backend
- [ ] `profile.php` updated with CLOB handling
- [ ] API returns photo data
- [ ] Test script confirms photo exists
- [ ] No PHP errors in logs

### Upload Process
- [ ] Can select image file
- [ ] Preview shows immediately
- [ ] Save button works
- [ ] Console shows success
- [ ] No upload errors

## 🎯 Quick Fix Steps

**If photo still not showing:**

1. **Clear everything and start fresh:**
   ```javascript
   // In browser console:
   localStorage.clear();
   location.reload();
   ```

2. **Login again**

3. **Go to profile page**

4. **Upload a NEW photo**

5. **Click Save Changes**

6. **Wait for "Saved!" message**

7. **Hard refresh (Ctrl+F5)**

8. **Check sidebar**

## 🔍 Debug Commands

**Run these in browser console:**

```javascript
// Check user data
console.log('User:', JSON.parse(localStorage.getItem('user')));

// Test API manually
fetch('http://localhost/Management%20Information%20System/backend/api/profile.php?id=1')
  .then(r => r.json())
  .then(d => {
    console.log('Profile data:', d);
    console.log('Has photo?', !!d.profile_photo);
    console.log('Photo length:', d.profile_photo?.length);
  });

// Check if photo is in state
// (Run this while on profile page)
console.log('Photo preview:', document.querySelector('img[alt="Profile"]')?.src);
```

## 📞 What to Report

If still not working, please provide:

1. **Console logs** (copy all `[Sidebar]` and `[Profile]` messages)
2. **Test script output** (from `test_profile_photo.php`)
3. **Network tab** (check if API call succeeds)
4. **Any error messages** you see

## ✨ Expected Result

After following these steps, you should see:

**Sidebar:**
- Your uploaded photo in a circle
- Your name below it
- Your role below that

**Profile Page:**
- Your photo in the preview
- All your saved details pre-filled
- Ability to change and save

The photo should persist across:
- Page refreshes
- Browser restarts
- Different pages in the app

---

**The CLOB handling fix should resolve the issue!** 🎉

Try accessing the test script first to verify the photo is in the database, then check the browser console logs.
