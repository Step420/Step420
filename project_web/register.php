<?php
session_start();
require_once 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);
    $confirm_password = trim($_POST['confirm_password']);

    if (empty($username) || empty($password) || empty($confirm_password)) {
        $error = "All fields are required";
    } elseif ($password !== $confirm_password) {
        $error = "Passwords do not match";
    } else {
        // Check if username already exists
        $checkSql = "SELECT COUNT(*) AS CNT FROM USERS WHERE USERNAME = :username";
        $checkStmt = oci_parse($conn, $checkSql);
        oci_bind_by_name($checkStmt, ':username', $username);
        if (!oci_execute($checkStmt)) {
            $e = oci_error($checkStmt);
            $error = "Database error: " . $e['message'];
        } else {
            $row = oci_fetch_assoc($checkStmt);
            if ($row && $row['CNT'] > 0) {
                $error = "Username already exists";
            } else {
                // Insert new user
                $hashed_password = password_hash($password, PASSWORD_DEFAULT);
                $sql = "INSERT INTO USERS (USERNAME, PASSWORD) VALUES (:username, :password)";
                $stmt = oci_parse($conn, $sql);
                oci_bind_by_name($stmt, ':username', $username);
                oci_bind_by_name($stmt, ':password', $hashed_password);
                if (!oci_execute($stmt)) {
                    $e = oci_error($stmt);
                    $error = "Database error: " . $e['message'];
                } else {
                    $_SESSION['success'] = "Registration successful! Please login.";
                    header("Location: index.php");
                    exit();
                }
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - Oracle Web</title>
    <link rel="stylesheet" href="css/style.css">
</head>
</head>
<body class="login-page">
    <div class="login-container">
        <h2>Register</h2>
        <?php
        if (isset($error)) {
            echo '<div class="error-message">' . htmlspecialchars($error) . '</div>';
        }
        ?>
        <form action="register.php" method="POST">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" placeholder="Choose a username" required>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Choose a password" required>
            </div>
            <div class="form-group">
                <label for="confirm_password">Confirm Password</label>
                <input type="password" id="confirm_password" name="confirm_password" placeholder="Confirm password" required>
            </div>
            <button type="submit">Register</button>
        </form>
        <p style="margin-top: 15px;">
            Already have an account? <a href="index.php">Login here</a>
        </p>
    </div>
</body>
</html>
