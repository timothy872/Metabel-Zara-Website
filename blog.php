<?php include("config.php"); ?>
<!DOCTYPE html>
<html lang="en">
<head>

<title>Marketing Insights | Metabel Zara</title>
<meta name="description" content="Explore marketing insights, TTL strategies, and industry trends from Metabel Zara.">
<meta name="keywords" content="Marketing Blog Kenya, TTL Marketing, Digital Marketing Insights">

<link rel="stylesheet" href="styles.css">
</head>
<body>

<div id="header"></div>

<section class="section">
<h2>Insights & Thinking</h2>

<?php
$result=$conn->query("SELECT * FROM blog ORDER BY created_at DESC");
while($row=$result->fetch_assoc()):
?>

<div class="service-card">
<h3><?= $row["title"]; ?></h3>
<p><?= $row["content"]; ?></p>
</div>

<?php endwhile; ?>

</section>

<div id="footer"></div>
<script src="script.js"></script>
</body>
</html>