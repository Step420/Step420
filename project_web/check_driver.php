<?php
echo "<h1>PDO Drivers Check</h1>";
echo "<pre>";
print_r(PDO::getAvailableDrivers());
echo "</pre>";

if (in_array("oci", PDO::getAvailableDrivers())) {
    echo "<h2 style='color:green'>SUCCESS: Oracle PDO driver (oci) is enabled!</h2>";
} else {
    echo "<h2 style='color:red'>ERROR: Oracle PDO driver (oci) is NOT enabled.</h2>";
    echo "<p>Please enable <strong>php_pdo_oci</strong> and <strong>php_oci8</strong> in your WAMP PHP settings.</p>";
}

echo "<hr>";
echo "<h1>PHP Info</h1>";
phpinfo();
?>
