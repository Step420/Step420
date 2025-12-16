<?php
// backend/check_columns.php
header("Content-Type: text/plain");
include_once 'db.php';

try {
    echo "Checking columns for HOSPITAL_USERS table...\n\n";

    // Standard Oracle catalog view for columns
    $sql = "SELECT column_name, data_type 
            FROM all_tab_columns 
            WHERE table_name = 'HOSPITAL_USERS' 
            ORDER BY column_name";

    $stmt = executeQuery($sql);
    
    $foundPhoto = false;
    
    while ($row = oci_fetch_assoc($stmt)) {
        echo str_pad($row['COLUMN_NAME'], 20) . " : " . $row['DATA_TYPE'] . "\n";
        if (strtoupper($row['COLUMN_NAME']) === 'PROFILE_PHOTO') {
            $foundPhoto = true;
        }
    }

    if (!$foundPhoto) {
        echo "\n❌ PROFILE_PHOTO column is MISSING!\n";
        echo "Attempting to add it now...\n";
        
        // Attempt to add it directly
        try {
            $alterSql = "ALTER TABLE hospital_users ADD profile_photo CLOB";
            $alterStmt = executeQuery($alterSql);
            echo "✅ Successfully executed: $alterSql\n";
        } catch (Exception $e) {
            echo "❌ Failed to add column: " . $e->getMessage() . "\n";
        }
    } else {
        echo "\n✅ PROFILE_PHOTO column ALREADY EXISTS.\n";
    }

} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
