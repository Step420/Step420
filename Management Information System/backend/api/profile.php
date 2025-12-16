<?php
// backend/api/profile.php

// CORS Headers
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Fetch user profile by ID
        if (!isset($_GET['id'])) {
            throw new Exception("User ID required");
        }
        
        $userId = $_GET['id'];
        error_log("[Profile API] Fetching profile for user ID: " . $userId);
        
        $sql = "SELECT id, name, email, role, phone, address, department, specialty, profile_photo, TO_CHAR(created_at, 'YYYY-MM-DD') as joined_at 
                FROM hospital_users 
                WHERE id = :id";
        
        $stmt = executeQuery($sql, [':id' => $userId]);
        
        $row = oci_fetch_assoc($stmt);
        
        if ($row) {
            // Lowercase keys and handle CLOB
            $profile = [];
            foreach ($row as $key => $value) {
                $lowerKey = strtolower($key);
                
                // Handle CLOB fields (profile_photo)
                if (is_object($value) && get_class($value) === 'OCI-Lob') {
                    $profile[$lowerKey] = $value->load();
                } else {
                    $profile[$lowerKey] = $value;
                }
            }
            
            echo json_encode($profile);
        } else {
            throw new Exception("User not found");
        }
    }
    elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Update user profile
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            throw new Exception("User ID required");
        }
        
        // Build update query dynamically based on provided fields
        $updateFields = [];
        $params = [':id' => $data->id];
        
        if (isset($data->name) && !empty($data->name)) {
            $updateFields[] = "name = :name";
            $params[':name'] = $data->name;
        }
        
        if (isset($data->phone)) {
            $updateFields[] = "phone = :phone";
            $params[':phone'] = $data->phone;
        }
        
        if (isset($data->address)) {
            $updateFields[] = "address = :address";
            $params[':address'] = $data->address;
        }
        
        if (isset($data->department)) {
            $updateFields[] = "department = :department";
            $params[':department'] = $data->department;
        }
        
        if (isset($data->specialty)) {
            $updateFields[] = "specialty = :specialty";
            $params[':specialty'] = $data->specialty;
        }
        
        if (isset($data->profile_photo)) {
            $updateFields[] = "profile_photo = :profile_photo";
            $params[':profile_photo'] = $data->profile_photo;
        }
        
        if (empty($updateFields)) {
            throw new Exception("No fields to update");
        }
        
        $sql = "UPDATE hospital_users SET " . implode(", ", $updateFields) . " WHERE id = :id";
        executeQuery($sql, $params);
        
        echo json_encode(["message" => "Profile updated successfully"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => $e->getMessage()]);
}
?>
