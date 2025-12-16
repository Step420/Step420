<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$diagnostics = [
    "php_version" => phpversion(),
    "pdo_drivers" => pdo_drivers(),
    "pdo_oci_enabled" => extension_loaded('pdo_oci'),
    "oci8_enabled" => extension_loaded('oci8'),
    "display_errors" => ini_get('display_errors'),
    "db_config_file_exists" => file_exists('../db.php'),
];

echo json_encode($diagnostics, JSON_PRETTY_PRINT);
?>
