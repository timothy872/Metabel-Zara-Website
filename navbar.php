<?php include(__DIR__ . '/config.php'); ?>

<header class="site-header">
  
  <div class="logo-name">
    <img src="<?php echo $base_url; ?>/assets/images/Favicon.png" 
         alt="Metabel Zara Logo" 
         class="header-logo">

    <span class="company-name">Metabel Zara</span>
  </div>

  <nav class="main-nav" id="navMenu">
    <a href="<?php echo $base_url; ?>/pages/home.php">Home</a>
    <a href="<?php echo $base_url; ?>/pages/about.php">About</a>
    <a href="<?php echo $base_url; ?>/pages/portfolio.php">Work</a>
    <a href="<?php echo $base_url; ?>/pages/blog.php">Blogs</a>
    <a href="<?php echo $base_url; ?>/pages/contact.php" class="cta-nav">Contact</a>
  </nav>

  <div class="hamburger" onclick="toggleMenu()">☰</div>

</header>