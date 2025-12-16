<?php
// backend/api/signup.php

// CORS Headers
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $data = json_decode(file_get_contents("php://input"));
        
        // Validate required fields
        if (!isset($data->name) || !isset($data->email) || !isset($data->password)) {
            throw new Exception("All fields are required");
        }
        
        // Validate email format
        if (!filter_var($data->email, FILTER_VALIDATE_EMAIL)) {
            throw new Exception("Invalid email format");
        }
        
        // Validate password strength
        if (strlen($data->password) < 6) {
            throw new Exception("Password must be at least 6 characters long");
        }
        
        // Check if email already exists
        $checkSql = "SELECT id FROM hospital_users WHERE email = :email";
        $checkStmt = executeQuery($checkSql, [':email' => $data->email]);
        $existing = oci_fetch_array($checkStmt, OCI_ASSOC);
        
        if ($existing) {
            throw new Exception("Email already registered");
        }
        
        // Hash password
        $passwordHash = password_hash($data->password, PASSWORD_BCRYPT);
        
        // Default role is 'doctor' unless specified
        $role = isset($data->role) ? $data->role : 'doctor';
        
        // Insert new user
        $sql = "INSERT INTO hospital_users (name, email, password_hash, role) VALUES (:name, :email, :password_hash, :role)";
        executeQuery($sql, [
            ':name' => $data->name,
            ':email' => $data->email,
            ':password_hash' => $passwordHash,
            ':role' => $role
        ]);
        
        // Return success with user info (excluding password)
        echo json_encode([
            "success" => true,
            "message" => "Account created successfully",
            "user" => [
                "name" => $data->name,
                "email" => $data->email,
                "role" => $role
            ]
        ]);
    } else {
        throw new Exception("Invalid request method");
    }
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>
