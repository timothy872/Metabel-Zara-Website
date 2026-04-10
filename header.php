<?php
include_once(__DIR__ . '/config.php');
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title><?php echo $page_title ?? "Metabel Zara"; ?></title>

<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="<?php echo $base_url; ?>/assets/css/base.css">
<link rel="stylesheet" href="<?php echo $base_url; ?>/assets/css/header.css">
<link rel="stylesheet" href="<?php echo $base_url; ?>/assets/css/footer.css">

<?php if ($page_title === "Home") : ?>
<link rel="stylesheet" href="<?php echo $base_url; ?>/assets/css/home.css">
<?php endif; ?>

</head>

<body>

<header class="site-header">

  <div class="logo-name">
    <a href="<?php echo $base_url; ?>/pages/home.php">
      <img src="<?php echo $base_url; ?>/assets/images/Favicon.png" class="header-logo">
    </a>
    <span class="company-name">Metabel Zara</span>
  </div>

  <!-- NAV -->
  <nav class="main-nav" id="mainNav">
    <a href="<?php echo $base_url; ?>/pages/home.php">Home</a>
    <a href="<?php echo $base_url; ?>/pages/about.php">About</a>
    <a href="<?php echo $base_url; ?>/pages/portfolio.php">Work</a>
    <a href="<?php echo $base_url; ?>/pages/blog.php">Blogs</a>
    <a href="<?php echo $base_url; ?>/pages/contact.php" class="cta-nav">Contact</a>
  </nav>

  <!-- TOGGLE -->
  <div class="menu-toggle" onclick="toggleMenu(this)">
    <span></span>
    <span></span>
    <span></span>
  </div>

</header>