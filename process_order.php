<?php
$name     = $_POST['name'];
$address  = $_POST['address'];
$payment  = $_POST['payment'];

$data = "Name: $name | Address: $address | Payment: $payment".PHP_EOL;

file_put_contents("orders.txt", $data, FILE_APPEND);

echo "<h2>Order Placed Successfully!</h2>";
echo "<p>Thank you, $name.</p>";
?>
