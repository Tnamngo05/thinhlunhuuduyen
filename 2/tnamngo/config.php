<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "tnamngo_db";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Kết nối CSDL thất bại: " . $conn->connect_error);
}
?>
