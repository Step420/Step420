<?php
// Test script to check profile photo storage
header("Content-Type: application/json");

include_once 'db.php';

try {
    $userId = isset($_GET['id']) ? $_GET['id'] : '1';
    
    echo "Testing profile photo for user ID: $userId\n\n";
    
    // Fetch profile
    $sql = "SELECT id, name, email, profile_photo FROM hospital_users WHERE id = :id";
    $stmt = executeQuery($sql, [':id' => $userId]);
    
    $row = oci_fetch_assoc($stmt);
    
    if ($row) {
        echo "User found: " . $row['NAME'] . "\n";
        echo "Email: " . $row['EMAIL'] . "\n";
        
        // Check if profile_photo is a CLOB
        if (is_object($row['PROFILE_PHOTO'])) {
            echo "Profile photo is a CLOB object\n";
            $photoData = $row['PROFILE_PHOTO']->load();
            echo "Photo data length: " . strlen($photoData) . " bytes\n";
            
            if (strlen($photoData) > 0) {
                echo "Photo data starts with: " . substr($photoData, 0, 50) . "...\n";
                echo "\n✅ Profile photo EXISTS and is readable!\n";
            } else {
                echo "\n❌ Profile photo is empty\n";
            }
        } else if ($row['PROFILE_PHOTO']) {
            echo "Profile photo is a string\n";
            echo "Photo data length: " . strlen($row['PROFILE_PHOTO']) . " bytes\n";
            echo "\n✅ Profile photo EXISTS!\n";
        } else {
            echo "\n❌ No profile photo found\n";
        }
    } else {
        echo "❌ User not found\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
