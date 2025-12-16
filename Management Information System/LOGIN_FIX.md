# Quick Fix for Login Issues

## Problem
You're getting 401 Unauthorized errors because you don't have a valid user account yet.

## Solution - 3 Options:

### Option 1: Use Signup Page (EASIEST) ✅
1. Go to: `http://localhost:5173/signup`
2. Fill in:
   - Name: Your Name
   - Email: admin@test.com
   - Password: admin123
3. Click "Get Started"
4. You'll be redirected to login
5. Login with those credentials!

### Option 2: Run SQL Directly in Oracle
```sql
-- Create a test admin user
INSERT INTO hospital_users (name, email, password_hash, role) 
VALUES (
    'Test Admin', 
    'admin@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- Password: admin123
    'admin'
);
COMMIT;
```

### Option 3: Use Your Existing Account
If you already created an account with email `flam5437@gmail.com`:

**Login with:**
- Email: `flam5437@gmail.com`
- Password: `Step@2004`

**If password doesn't work, reset it:**
```sql
-- Update password to 'admin123'
UPDATE hospital_users 
SET password_hash = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE email = 'flam5437@gmail.com';
COMMIT;
```

Then login with:
- Email: `flam5437@gmail.com`
- Password: `admin123`

---

## Why This Happened
The 401 errors mean:
- Either the email doesn't exist in the database
- Or the password doesn't match the hashed password

## Recommended Steps:
1. **Try Option 1** (Signup page) - This is the easiest!
2. If that doesn't work, check if HOSPITAL_USERS table exists
3. Run the SQL from Option 2 to create a test user

---

## After Login Works:
1. Make yourself admin:
   ```sql
   UPDATE hospital_users SET role = 'admin' WHERE email = 'admin@test.com';
   COMMIT;
   ```
2. Logout and login again
3. You'll see User Management in Settings!

---

**TIP:** The signup page is fully functional now, so creating new accounts is the easiest way forward!
