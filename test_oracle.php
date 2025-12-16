<?php
$conn = oci_connect("system", "Step2004", "//localhost:1521/ORCLPDB");

if (!$conn) {
    $e = oci_error();
    echo "Connection failed: " . $e['message'];
} else {
    echo "Oracle Connected Successfully!";
}

oci_close($conn);
?>
