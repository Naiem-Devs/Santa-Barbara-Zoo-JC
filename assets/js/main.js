(function ($) {
	"use strict";

	// menu
	$(".siteBar-btn").click(function (event) {
		event.preventDefault();
		$(this).toggleClass("active");
		$(".mobile-menu").toggleClass("siteBar");
		$("body").toggleClass("overflow-hidden");
	});

	// owlCarousel
	$(".feedBack__slider").owlCarousel({
		loop: true,
		margin: 30,
		items: 1,
		navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
		nav: false,
		dots: false,
	});

	// page Animation
	AOS.init({
		mirror: true,
		duration: 1500,
		initClassName: "aos-init",
		once: true,
		disable: "mobile",
	});

	// data-aos="fade-up"
	// data-aos-delay="300"
})(jQuery);
