<?php include("config.php"); ?>
<!DOCTYPE html>
<html>
<head>
<title>Careers | Metabel Zara</title>

<meta name="description" content="Join Metabel Zara marketing agency. Explore careers in digital marketing, branding, and activations.">

<link rel="stylesheet" href="styles.css">
</head>
<body>

<div id="header"></div>

<section class="section">
<h2>Careers</h2>

<?php
$result=$conn->query("SELECT * FROM careers ORDER BY created_at DESC");
while($job=$result->fetch_assoc()):
?>

<div class="service-card">
<h3><?= $job["title"]; ?></h3>
<p><?= $job["description"]; ?></p>
</div>

<?php endwhile; ?>

</section>

<div id="footer"></div>
<script src="script.js"></script>
</body>
</html>