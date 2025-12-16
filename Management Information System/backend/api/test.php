<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

echo json_encode([
    "status" => "success",
    "message" => "Backend is running!",
    "timestamp" => date('Y-m-d H:i:s')
]);
?>
