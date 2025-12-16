<?php
// backend/update_profile_schema.php
// Run this script to add profile fields to the hospital_users table

include_once 'db.php';

$commands = [
    // Add phone column
    "BEGIN
       EXECUTE IMMEDIATE 'ALTER TABLE hospital_users ADD phone VARCHAR2(20)';
    EXCEPTION
       WHEN OTHERS THEN
          IF SQLCODE != -1430 THEN
             RAISE;
          END IF;
    END;",
    
    // Add address column
    "BEGIN
       EXECUTE IMMEDIATE 'ALTER TABLE hospital_users ADD address VARCHAR2(500)';
    EXCEPTION
       WHEN OTHERS THEN
          IF SQLCODE != -1430 THEN
             RAISE;
          END IF;
    END;",
    
    // Add department column
    "BEGIN
       EXECUTE IMMEDIATE 'ALTER TABLE hospital_users ADD department VARCHAR2(100)';
    EXCEPTION
       WHEN OTHERS THEN
          IF SQLCODE != -1430 THEN
             RAISE;
          END IF;
    END;",
    
    // Add specialty column
    "BEGIN
       EXECUTE IMMEDIATE 'ALTER TABLE hospital_users ADD specialty VARCHAR2(100)';
    EXCEPTION
       WHEN OTHERS THEN
          IF SQLCODE != -1430 THEN
             RAISE;
          END IF;
    END;",
    
    // Add profile_photo column (stores base64 encoded image or URL)
    "BEGIN
       EXECUTE IMMEDIATE 'ALTER TABLE hospital_users ADD profile_photo CLOB';
    EXCEPTION
       WHEN OTHERS THEN
          IF SQLCODE != -1430 THEN
             RAISE;
          END IF;
    END;"
];

echo "<h2>Updating Database Schema for Profile Fields</h2>";

foreach ($commands as $sql) {
    try {
        executeQuery($sql);
        echo "✓ Executed successfully<br>";
    } catch (Exception $e) {
        echo "⚠ Error: " . $e->getMessage() . "<br>";
    }
}

echo "<br><strong>Schema update complete!</strong><br>";
echo "New fields added to hospital_users table:<br>";
echo "- phone (VARCHAR2(20))<br>";
echo "- address (VARCHAR2(500))<br>";
echo "- department (VARCHAR2(100))<br>";
echo "- specialty (VARCHAR2(100))<br>";
echo "- profile_photo (CLOB)<br>";
?>
