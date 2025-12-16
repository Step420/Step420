<?php
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Oracle Web</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-header">
        <h1>Dashboard</h1>
        <div class="user-info">
            Welcome, <strong><?php echo htmlspecialchars($_SESSION['username']); ?></strong>
        </div>
    </div>

    <div class="dashboard-grid">
        <!-- Stats Card -->
        <div class="card">
            <h3>System Status</h3>
            <p class="status-ok">● Operational</p>
            <p>Database: Oracle XE</p>
        </div>

        <!-- User Details Card -->
        <div class="card">
            <h3>Profile Info</h3>
            <p>Username: <?php echo htmlspecialchars($_SESSION['username']); ?></p>
            <p>Role: Administrator (Demo)</p>
            <p>Member since: <?php echo date('Y-m-d'); ?></p>
        </div>

        <!-- Recent Activity Card -->
        <div class="card full-width">
            <h3>Recent Activity</h3>
            <table class="activity-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Action</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><?php echo date('H:i:s'); ?></td>
                        <td>Login</td>
                        <td><span class="badge success">Success</span></td>
                    </tr>
                    <tr>
                        <td><?php echo date('H:i:s', strtotime('-5 minutes')); ?></td>
                        <td>System Check</td>
                        <td><span class="badge success">Completed</span></td>
                    </tr>
                    <tr>
                        <td><?php echo date('H:i:s', strtotime('-1 hour')); ?></td>
                        <td>Database Backup</td>
                        <td><span class="badge warning">Pending</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="dashboard-actions">
        <a href="logout.php" class="logout-btn">Logout</a>
    </div>
</body>
</html>
