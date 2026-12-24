/*
 * Shared site details — edit links here and every page updates.
 *
 * Any page with <footer class="site-footer" id="contact"></footer> gets the
 * contact footer built from these values. Any element with data-link="key"
 * (e.g. data-link="linkedin") gets its href set from LINKS[key].
 */
(function () {
	var LINKS = {
		email: 'mailto:dean.ockenden@gmail.com',
		linkedin: 'https://www.linkedin.com/in/deanockenden/',
		resume: 'https://docs.google.com/document/d/1yazIn33sqaB6zRJo9Itt_W56phctU9p_0T56Fomm6yI/edit?usp=sharing',
	};
	var NAME_LINE = 'Dean Ockenden · Sydney, NSW';
	var ABN = '93 290 893 863';

	var footer = document.querySelector('footer.site-footer');
	if (footer && !footer.children.length) {
		var eyebrow = footer.getAttribute('data-eyebrow') || 'Contact';
		footer.innerHTML =
			'<div class="wrap">' +
			'<p class="eyebrow">' + eyebrow + '</p>' +
			'<div class="footer-top">' +
			'<h2 class="display">Have a project?</h2>' +
			'<div class="footer-links">' +
			'<a data-link="email" class="btn btn-light">Email me</a>' +
			'<a data-link="linkedin" target="_blank" rel="noopener" class="btn btn-outline-dark">LinkedIn ↗</a>' +
			'<a data-link="resume" target="_blank" rel="noopener" class="btn btn-outline-dark">Resume ↗</a>' +
			'</div></div>' +
			'<div class="footer-bottom">' +
			'<span>' + NAME_LINE + '</span>' +
			'<span class="abn">ABN ' + ABN + '</span>' +
			'</div></div>';
	}

	document.querySelectorAll('[data-link]').forEach(function (el) {
		var href = LINKS[el.getAttribute('data-link')];
		if (href) el.setAttribute('href', href);
	});
})();
