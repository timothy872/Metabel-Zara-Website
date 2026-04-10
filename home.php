<?php
$page_title = "Home";
include(__DIR__ . '/../includes/header.php');
?>

<!-- =========================
     FULLSCREEN HERO WRAPPER
========================= -->
<section class="home-screen">

  <!-- LEFT SIDE -->
  <div class="hero-left">

    <div class="hero-content">
      <h1>We Build Powerful Brands</h1>
      <p>Your trusted Through-The-Line marketing partner</p>

      <a href="<?php echo $base_url; ?>/pages/contact.php" class="cta-btn">
        Get in Touch
      </a>
    </div>

  </div>

  <!-- RIGHT SIDE -->
  <div class="hero-right">

    <video autoplay muted loop playsinline>
      <source src="<?php echo $base_url; ?>/assets/videos/hero-video.mp4" type="video/mp4">
    </video>

  </div>

  <!-- =========================
       CLIENT LOGO STRIP
  ========================= -->
  <div class="logo-strip">

    <div class="logo-track">

      <img src="<?php echo $base_url; ?>/assets/logos/Capwell Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Airtel Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Shalina Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Weetabix Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Farmers Choice Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/International Rescue Committee Logo.png">

      <!-- duplicate for infinite loop -->
      <img src="<?php echo $base_url; ?>/assets/logos/Capwell Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Airtel Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Shalina Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Weetabix Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/Farmers Choice Logo.png">
      <img src="<?php echo $base_url; ?>/assets/logos/International Rescue Committee Logo.png">

    </div>

  </div>

</section>

