<?php
session_start();
if (isset($_SESSION['user_id'])) {
    header("Location: dashboard.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Oracle Web Login</title>
    <link rel="stylesheet" href="css/style.css">
</head>
</head>
<body class="login-page">
    <div class="login-container">
        <h2>Login</h2>
        <?php
        if (isset($_SESSION['error'])) {
            echo '<div class="error-message">' . $_SESSION['error'] . '</div>';
            unset($_SESSION['error']);
        }
        ?>
        <div id="client-error" class="error-message"></div>
        <form action="login.php" method="POST" onsubmit="return validateLoginForm()">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" placeholder="Enter username">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Enter password">
            </div>
        <button type="submit">Login</button>
        </form>
        <p style="margin-top: 15px;">
            Don't have an account? <a class="register-link" href="register.php">Register here</a>
        </p>
    </div>
    <script src="js/script.js"></script>
</body>
</html>
