<?php
// create_test_user.php - Quick script to create a test user

include_once 'db.php';

$name = 'Test Admin';
$email = 'admin@test.com';
$password = 'admin123'; // Simple password for testing
$role = 'admin';

try {
    // Check if user already exists
    $checkSql = "SELECT id FROM hospital_users WHERE email = :email";
    $checkStmt = executeQuery($checkSql, [':email' => $email]);
    $existing = oci_fetch_array($checkStmt, OCI_ASSOC);
    
    if ($existing) {
        echo "❌ User already exists with email: $email\n";
        echo "You can login with:\n";
        echo "Email: $email\n";
        echo "Password: $password\n";
        exit;
    }
    
    // Hash password
    $passwordHash = password_hash($password, PASSWORD_BCRYPT);
    
    // Insert new user
    $sql = "INSERT INTO hospital_users (name, email, password_hash, role) VALUES (:name, :email, :password_hash, :role)";
    executeQuery($sql, [
        ':name' => $name,
        ':email' => $email,
        ':password_hash' => $passwordHash,
        ':role' => $role
    ]);
    
    echo "✅ Success! Test admin user created.\n\n";
    echo "Login credentials:\n";
    echo "==================\n";
    echo "Email: $email\n";
    echo "Password: $password\n";
    echo "Role: $role\n\n";
    echo "You can now login at: http://localhost:5173/login\n";
    
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
?>
