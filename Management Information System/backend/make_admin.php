<?php
// make_admin.php - Quick script to make a user an admin

include_once 'db.php';

$email = 'flam5437@gmail.com'; // Change this to the email you want to make admin

try {
    $sql = "UPDATE hospital_users SET role = 'admin' WHERE email = :email";
    $stmt = executeQuery($sql, [':email' => $email]);
    
    echo "✅ Success! User $email is now an admin.\n";
    echo "Please log out and log back in to see the User Management section.\n";
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>
