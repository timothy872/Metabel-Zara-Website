<?php
$conn = new mysqli("localhost", "root", "", "metabelzara");

if($conn->connect_error){
  die("Connection failed: " . $conn->connect_error);
}
?>