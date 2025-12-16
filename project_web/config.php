<?php
// Oracle connection
$username = 'system';
$password = 'Step2004';
$connection_string = "(DESCRIPTION=
    (ADDRESS_LIST=
        (ADDRESS=(PROTOCOL=TCP)(HOST=localhost)(PORT=1521))
    )
    (CONNECT_DATA=
        (SERVICE_NAME=ORCLPDB)
    )
)";

// Connect
$conn = oci_connect($username, $password, $connection_string);

if (!$conn) {
    $e = oci_error();
    die("Connection failed: " . $e['message']);
}

// Connection established - ready to use $conn in other scripts
?>

