<?php
session_start();
require_once 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    if (empty($username) || empty($password)) {
        $_SESSION['error'] = "Username and Password are required";
        header("Location: index.php");
        exit();
    }

    try {
        // Prepare SQL statement to prevent SQL injection
        // IMPORTANT: Assuming table 'USERS' with columns 'USERNAME' and 'PASSWORD'
        // Ideally passwords should be hashed (e.g., password_verify). 
        // For this scaffolding, we'll check plain text matching, but strongly recommend hashing in production.
        
        $sql = "SELECT * FROM USERS WHERE USERNAME = :username";
        $stmt = oci_parse($conn, $sql);
        $stmt->bindParam(':username', $username);
        $stmt->execute();

        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            // Verify password
            if (password_verify($password, $user['PASSWORD'])) {
                // Login success
                $_SESSION['user_id'] = $user['ID'] ?? $user['USERNAME']; // Use ID if available, else username
                $_SESSION['username'] = $user['USERNAME'];
                header("Location: dashboard.php");
                exit();
            } else {
                $_SESSION['error'] = "Invalid password";
                header("Location: index.php");
                exit();
            }
        } else {
            $_SESSION['error'] = "User not found";
            header("Location: index.php");
            exit();
        }

    } catch(PDOException $e) {
        $_SESSION['error'] = "Database error: " . $e->getMessage();
        header("Location: index.php");
        exit();
    }
} else {
    header("Location: index.php");
    exit();
}
?>
