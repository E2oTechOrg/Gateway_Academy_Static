// Newest first. To add an event, copy one block.
const events = [
		{ date: "November 2026", title: "Felicitation Program: TNPDCL Field Assistant Selections",
	  text: "Our students selected as Field Assistants in TNPDCL were honoured with mementos.",
	  photos: ["nov-4","nov-1","nov-3","nov-2"],
	  insta: [
		"https://www.instagram.com/share/GEV6kqn-B",
		"https://www.instagram.com/share/H6Y8vlPxG",
		"https://www.instagram.com/share/GQQRXMRnD"
	  ] },
	{ date: "October 2026", title: "A Grand Welcome: Felicitation of Achievers",
	  text: "Our students selected as Technical Assistants in TNPDCL were welcomed and honoured.",
	  photos: ["oct-1","oct-2"] },
	{ date: "August 2026", title: "Student Award Function: Vivek and Vetrivel",
	  text: "Award function for our TNPDCL (TNEB) Assistant Engineer achievers.",
	  photos: ["aug-1"],
	  reel: "DbAMrtkjwzx" },
	{ date: "11 June 2026", title: "Felicitation Program: TNPDCL Field Assistant Selections",
	  text: "Felicitation ceremony for our selected TNPDCL (TNEB) Assistant Engineers.",
	  photos: ["jun-1","jun-2"],
	  reel: "DZc1BHCJnXc" },
	{ date: "27 July 2025", title: "Felicitation: TNPDCL (TNEB) Assistant Engineers 2025",
	  text: "Felicitation ceremony for our selected candidates in TNPDCL (TNEB) Assistant Engineers 2025.",
	  photos: ["felicitation-2025"],
	  video: "felicitation-2025",
	  link: "https://www.facebook.com/share/1EJJ98KdrB/" },
	{ date: "13 – 22 June 2025", title: "TNEB Officers Motivation",
	  text: "Motivation sessions with TNEB officers.",
	  photos: ["motivation-2025"],
	  video: "motivation-2025",
	  reel: "DcyMDyYDYEe" }
];

const evGrid = document.getElementById("ev-grid");
const evSrc = name => `img/events/${name}.jpg`;

evGrid.innerHTML = events.slice(0, Number(evGrid.dataset.limit) || events.length).map((e, i) => `
	<article class="ev-card">
		<div class="ev-media">
			${e.photos
				? `<img class="ev-cover" src="${evSrc(e.photos[0])}" alt="${e.title}" loading="lazy">`
				: `<img class="ev-cover ev-logo" src="img/gateway logo.png" alt="">`}
			<span class="ev-date">${e.date}</span>
		</div>
		<div class="ev-body">
			<h3 class="ev-title">${e.title}</h3>
			<p class="ev-text">${e.text}</p>
			<button type="button" class="ev-more" data-i="${i}">Read More →</button>
		</div>
	</article>`).join("");

document.body.insertAdjacentHTML("beforeend", `
<dialog id="ev-modal" aria-labelledby="m-title">
	<div class="ev-inner">
		<form method="dialog" class="ev-close"><button aria-label="Close">&times;</button></form>
		<p id="m-date" class="ev-when"></p>
		<h3 id="m-title" class="text-3xl font-bold"></h3>
		<p id="m-text" class="text-gray-600 mt-3 leading-8"></p>
		<div class="flex flex-wrap gap-3 mt-4">
			<a id="m-link" class="ev-btn" target="_blank" rel="noopener">View Facebook post</a>
			<a id="m-reel" class="ev-btn" target="_blank" rel="noopener">Watch on Instagram</a>
		</div>
		<div id="m-clip" class="mt-4"></div>
		<div id="m-video" class="ev-video"></div>
		<div id="m-insta" class="flex flex-wrap justify-center gap-3 my-4"></div>
		<div id="m-photos" class="ev-photos"></div>
	</div>
</dialog>`);

const $m = id => document.getElementById(id);

evGrid.addEventListener("click", ev => {
	const btn = ev.target.closest("[data-i]");
	if (!btn) return;
	const e = events[btn.dataset.i];
	$m("m-date").textContent = e.date;
	$m("m-title").textContent = e.title;
	$m("m-text").textContent = e.text;
	const reel = e.reel ? `https://www.instagram.com/reel/${e.reel}/` : "";
	[["m-link", e.link], ["m-reel", reel]].forEach(([id, url]) => {
		$m(id).style.display = url ? "" : "none";
		if (url) $m(id).href = url;
	});
	$m("m-clip").innerHTML = e.video
		? `<video src="img/events/${e.video}.mp4" poster="${evSrc(e.video)}" controls playsinline preload="metadata" style="width:100%;max-height:70vh;border-radius:12px;background:#000"></video>`
		: "";
	$m("m-video").innerHTML = reel ? `<iframe src="${reel}embed" title="${e.title} video" allowfullscreen></iframe>` : "";
	// Events with a video skip photos, so the thumbnail isn't repeated
	$m("m-photos").innerHTML = e.video ? "" : (e.photos || []).map(p => `<img src="${evSrc(p)}" alt="${e.title}">`).join("");
		$m("m-insta").innerHTML = (e.insta || []).map((url, n) => {
		const id = url.match(/\/(?:reel|p)\/([\w-]+)/)?.[1];
		return id
			? `<iframe src="https://www.instagram.com/reel/${id}/embed" title="${e.title} video ${n + 1}" style="width:320px;max-width:100%;height:560px;border:0" allowfullscreen></iframe>`
			: `<a class="ev-btn" href="${url}" target="_blank" rel="noopener">Watch video ${n + 1} on Instagram</a>`;
	}).join("");
	$m("ev-modal").showModal();
	$m("ev-modal").scrollTop = 0;
});

$m("ev-modal").addEventListener("click", ev => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); });
$m("ev-modal").addEventListener("close", () => {
	$m("m-video").innerHTML = "";
	$m("m-clip").innerHTML = "";
	$m("m-insta").innerHTML = "";
});