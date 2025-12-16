<?php
include 'config.php'; // your OCI8 config.php

echo "✅ Database connection test page<br>";

// Test a simple query using OCI8
$sql = "SELECT sysdate FROM dual";
$stid = oci_parse($conn, $sql);  // Prepare SQL
if (!$stid) {
    $e = oci_error($conn);
    die("❌ Query preparation failed: " . $e['message']);
}

$r = oci_execute($stid);          // Execute SQL
if (!$r) {
    $e = oci_error($stid);
    die("❌ Query execution failed: " . $e['message']);
}

// Fetch result
$row = oci_fetch_assoc($stid);
if ($row) {
    echo "Oracle connected! Current date/time: " . $row['SYSDATE'];
} else {
    echo "❌ No data returned";
}

// Free resources and close statement
oci_free_statement($stid);
?>
