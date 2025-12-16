<?php
// backend/api/referrals.php

// CORS Headers - Allow requests from your React frontend
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../db.php';

try {
    // 1. Check if we received a GET request
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        
        // 2. Prepare SQL query
        // Oracle uses double quotes " for identifiers if case-sensitive, but standardized to uppercase usually
        // We select all columns from the REFERRALS table
        $sql = "SELECT id, patient_name, age, origin_clinic as \"from\", target_hospital as \"to\", priority, status, 
                TO_CHAR(received_at, 'YYYY-MM-DD HH24:MI:SS') as received 
                FROM referrals 
                ORDER BY received_at DESC";
        
        $sql = "SELECT id, patient_name, age, origin_clinic as \"from\", target_hospital as \"to\", priority, status, 
                TO_CHAR(received_at, 'YYYY-MM-DD HH24:MI:SS') as received 
                FROM referrals 
                ORDER BY received_at DESC";
        
        $stmt = executeQuery($sql);
        
        // 3. Fetch all results
        // oci_fetch_all fetches into a column-based array by default, we want row-based
        $nrows = oci_fetch_all($stmt, $referrals, null, null, OCI_FETCHSTATEMENT_BY_ROW);
        
        // 4. Transform keys to lowercase if Oracle returns uppercase (common behavior)
        // and match frontend expectation (e.g., 'patient_name' -> 'patient')
        $formatted_referrals = array_map(function($item) {
            // Handle Oracle's potential uppercase keys
            $item = array_change_key_case($item, CASE_LOWER);
            
            return [
                'id' => $item['id'],
                'patient' => $item['patient_name'], // Map DB column to Frontend prop
                'age' => $item['age'],
                'from' => $item['from'],
                'to' => $item['to'], // 'to' is a reserved word in SQL sometimes, handled by alias above
                'priority' => $item['priority'],
                'status' => $item['status'],
                'received' => $item['received'] // You might want to format this "10 mins ago" style in frontend
            ];
        }, $referrals);

        // 5. Return JSON
        echo json_encode($formatted_referrals);
        
    } else {
        http_response_code(405); // Method Not Allowed
        echo json_encode(["message" => "Method not allowed"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Error fetching referrals: " . $e->getMessage()]);
}
?>
