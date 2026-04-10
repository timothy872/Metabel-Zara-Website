<?php
session_start();
include("../config.php");

if($_SERVER["REQUEST_METHOD"]=="POST"){
  $user=$_POST["username"];
  $pass=md5($_POST["password"]);

  $query=$conn->query("SELECT * FROM admin WHERE username='$user' AND password='$pass'");

  if($query->num_rows>0){
    $_SESSION["admin"]=true;
    header("Location: dashboard.php");
  } else {
    echo "Invalid Login";
  }
}
?>

<form method="POST">
<input name="username" placeholder="Username">
<input type="password" name="password" placeholder="Password">
<button>Login</button>
</form>