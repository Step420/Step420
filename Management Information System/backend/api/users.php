<?php
// backend/api/users.php

// CORS Headers
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Fetch all users
        $sql = "SELECT id, name, email, role, TO_CHAR(created_at, 'YYYY-MM-DD') as joined_at FROM hospital_users ORDER BY id ASC";
        $stmt = executeQuery($sql);
        
        $users = [];
        $nrows = oci_fetch_all($stmt, $users, null, null, OCI_FETCHSTATEMENT_BY_ROW);
        
        // Lowercase keys
        $formatted_users = array_map(function($item) {
            return array_change_key_case($item, CASE_LOWER);
        }, $users);
        
        echo json_encode($formatted_users);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Add new user
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->name) || !isset($data->email) || !isset($data->password)) {
            throw new Exception("Missing required fields");
        }
        
        $pw = password_hash($data->password, PASSWORD_BCRYPT);
        $role = $data->role ?? 'doctor';
        
        $sql = "INSERT INTO hospital_users (name, email, password_hash, role) VALUES (:name, :email, :pw, :role)";
        executeQuery($sql, [
            ':name' => $data->name,
            ':email' => $data->email,
            ':pw' => $pw,
            ':role' => $role
        ]);
        
        echo json_encode(["message" => "User created successfully"]);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Update existing user
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id) || !isset($data->name) || !isset($data->email) || !isset($data->role)) {
            throw new Exception("Missing required fields");
        }
        
        // Build update query - only update password if provided
        if (isset($data->password) && !empty($data->password)) {
            $pw = password_hash($data->password, PASSWORD_BCRYPT);
            $sql = "UPDATE hospital_users SET name = :name, email = :email, role = :role, password_hash = :pw WHERE id = :id";
            executeQuery($sql, [
                ':id' => $data->id,
                ':name' => $data->name,
                ':email' => $data->email,
                ':role' => $data->role,
                ':pw' => $pw
            ]);
        } else {
            $sql = "UPDATE hospital_users SET name = :name, email = :email, role = :role WHERE id = :id";
            executeQuery($sql, [
                ':id' => $data->id,
                ':name' => $data->name,
                ':email' => $data->email,
                ':role' => $data->role
            ]);
        }
        
        echo json_encode(["message" => "User updated successfully"]);
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        // Delete user
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            throw new Exception("User ID required");
        }
        
        $sql = "DELETE FROM hospital_users WHERE id = :id";
        executeQuery($sql, [':id' => $data->id]);
        
        echo json_encode(["message" => "User deleted successfully"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => $e->getMessage()]);
}
?>
