<?php
// backend/fix_all_columns.php
header("Content-Type: text/plain");
include_once 'db.php';

echo "Running comprehensive schema check...\n\n";

$columnsToAdd = [
    'PHONE' => "ALTER TABLE hospital_users ADD phone VARCHAR2(20)",
    'ADDRESS' => "ALTER TABLE hospital_users ADD address VARCHAR2(500)",
    'DEPARTMENT' => "ALTER TABLE hospital_users ADD department VARCHAR2(100)",
    'SPECIALTY' => "ALTER TABLE hospital_users ADD specialty VARCHAR2(100)",
    'PROFILE_PHOTO' => "ALTER TABLE hospital_users ADD profile_photo CLOB"
];

try {
    // Get existing columns
    $sql = "SELECT column_name FROM all_tab_columns WHERE table_name = 'HOSPITAL_USERS'";
    $stmt = executeQuery($sql);
    $existingColumns = [];
    while ($row = oci_fetch_assoc($stmt)) {
        $existingColumns[] = strtoupper($row['COLUMN_NAME']);
    }

    echo "Existing columns: " . implode(', ', $existingColumns) . "\n\n";

    foreach ($columnsToAdd as $colName => $alterSql) {
        if (!in_array($colName, $existingColumns)) {
            echo "❌ Column $colName is MISSING. Adding it...\n";
            try {
                executeQuery($alterSql);
                echo "✅ Added $colName successfully.\n";
            } catch (Exception $e) {
                echo "⚠️ Failed to add $colName: " . $e->getMessage() . "\n";
            }
        } else {
            echo "✅ Column $colName already exists.\n";
        }
    }

    echo "\nSchema check complete.";

} catch (Exception $e) {
    echo "Fatal Error: " . $e->getMessage();
}
?>
