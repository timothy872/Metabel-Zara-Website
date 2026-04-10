<?php
session_start();
if(!isset($_SESSION["admin"])) header("Location: login.php");
?>

<h2>CMS Dashboard</h2>

<h3>Add Blog Post</h3>
<form action="add_blog.php" method="POST">
<input name="title" placeholder="Title">
<textarea name="content"></textarea>
<button>Add</button>
</form>

<h3>Add Job</h3>
<form action="add_job.php" method="POST">
<input name="title" placeholder="Job Title">
<textarea name="description"></textarea>
<button>Add</button>
</form>