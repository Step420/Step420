<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

try {
    $conn = new PDO("oci:dbname=localhost:1521/ORCLPDB", "system", "Step2004");
    echo "✅ Connected via PDO!";
} catch (PDOException $e) {
    echo "❌ PDO connection failed: " . $e->getMessage();
}
?>
