<?php
// backend/api/login.php

// CORS Headers
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Get JSON input
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->email) || !isset($data->password)) {
            http_response_code(400); // Bad Request
            echo json_encode(["message" => "Email and password are required."]);
            exit();
        }

        $email = $data->email;
        $password = $data->password;

        // Prepare SQL to find user by email
        // Reverting to standard unquoted identifiers (Oracle usually defaults to UPPERCASE tables/columns)
        $sql = "SELECT id, name, email, password_hash, role FROM hospital_users WHERE email = :email";
        
        // Use our new Helper function which returns the Statement resource
        $stmt = executeQuery($sql, [':email' => $email]);

        // Fetch user
        $user = oci_fetch_assoc($stmt);

        // If oci_fetch_assoc returns keys in uppercase (default behavior even for quoted cols sometimes depending on driver settings),
        // we might need to normalize. But usually quoted lowercase returns lowercase keys.
        // Let's change key lookups to be case-insensitive or check both.
        // Helper to get value regardless of case
        $getUserValue = function($key) use ($user) {
            if (!$user) return null;
            if (isset($user[$key])) return $user[$key];
            $upper = strtoupper($key);
            if (isset($user[$upper])) return $user[$upper];
            $lower = strtolower($key);
            if (isset($user[$lower])) return $user[$lower];
            return null;
        };

        if ($user) {
            $dbHash = $getUserValue('password_hash');
            
            // Debug: Log what we got (remove in production)
            error_log("User found: " . $getUserValue('email'));
            error_log("Has password hash: " . ($dbHash ? "yes" : "no"));
            
            // Verify password
            if ($dbHash && password_verify($password, $dbHash)) { 
                
                // Password is correct
                http_response_code(200);
                
                // Return user info
                echo json_encode([
                    "message" => "Login successful",
                    "user" => [
                        "id" => $getUserValue('id'),
                        "name" => $getUserValue('name'),
                        "email" => $getUserValue('email'),
                        "role" => $getUserValue('role')
                    ]
                ]);
            } else {
                http_response_code(401); // Unauthorized
                echo json_encode([
                    "message" => "Invalid password",
                    "debug" => "Password verification failed"
                ]);
            }
        } else {
            http_response_code(401); // Unauthorized
            echo json_encode([
                "message" => "User not found",
                "debug" => "No user with email: " . $email
            ]);
        }
    } else {
        http_response_code(405); // Method Not Allowed
        echo json_encode(["message" => "Method not allowed"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Login error: " . $e->getMessage()]);
}
?>
