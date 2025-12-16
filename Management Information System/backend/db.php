<?php
// backend/db.php

// Oracle Database Connection Configuration
$username = 'system';
$password = 'Step2004';
$connection_string = 'localhost:1521/orcl'; 

// Preven HTML warnings from breaking JSON
error_reporting(0); 
ini_set('display_errors', 0);

try {
    // Connect using OCI8 driver (more reliable than PDO_OCI sometimes)
    // Use @ to suppress PHP warnings, we handle errors manually below
    $conn = @oci_connect($username, $password, $connection_string);
    
    if (!$conn) {
        $e = oci_error();
        throw new Exception($e['message']);
    }

} catch(Exception $e) {
    header('Content-Type: application/json');
    http_response_code(500);
    echo json_encode(["message" => "Connection failed: " . $e->getMessage()]);
    exit();
}

/**
 * Execute a query with parameters binding
 * Note: OCI8 uses :name for binding, not ?
 */
function executeQuery($sql, $params = []) {
    global $conn;
    
    $stmt = oci_parse($conn, $sql);
    if (!$stmt) {
        $e = oci_error($conn);
        header('Content-Type: application/json');
        http_response_code(500);
        echo json_encode(["message" => "Prepare failed: " . $e['message']]);
        exit();
    }
    
    // Bind parameters
    foreach ($params as $key => $value) {
        // OCI8 requires binding by reference for input parameters if we want to be safe, 
        // but simple bind_by_name works for values.
        // We need to ensure we bind to :key
        $bindKey = ':' . ltrim($key, ':');
        oci_bind_by_name($stmt, $bindKey, $params[$key]);
    }
    
    $result = oci_execute($stmt);
    
    if (!$result) {
        $e = oci_error($stmt);
        header('Content-Type: application/json');
        http_response_code(500);
        echo json_encode(["message" => "Execution failed: " . $e['message']]);
        exit();
    }
    
    return $stmt;
}
?>
