var video;

window.addEventListener("load", function () {
	console.log("Good job opening the window");

	// Page load: initialize video, no autoplay, no looping
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	video.load();

	// Show the initial volume
	updateVolumeInfo();

	// Play
	document.querySelector("#play").addEventListener("click", function () {
		console.log("Play Video");
		video.play();
		updateVolumeInfo();
	});

	// Pause
	document.querySelector("#pause").addEventListener("click", function () {
		console.log("Pause Video");
		video.pause();
	});

	// Slow down: multiply by 0.9 (10% slower)
	document.querySelector("#slower").addEventListener("click", function () {
		video.playbackRate *= 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// Speed up: divide by 0.9, the exact inverse of slowing down
	document.querySelector("#faster").addEventListener("click", function () {
		video.playbackRate /= 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// Skip ahead 10 seconds, wrap to start if past the end
	document.querySelector("#skip").addEventListener("click", function () {
		if (video.currentTime + 10 >= video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location is " + video.currentTime);
	});

	// Mute / unmute and update button text
	document.querySelector("#mute").addEventListener("click", function () {
		video.muted = !video.muted;
		this.textContent = video.muted ? "Unmute" : "Mute";
	});

	// Volume slider
	document.querySelector("#slider").addEventListener("input", function () {
		video.volume = this.value / 100;
		updateVolumeInfo();
	});

	// Styled: add the oldSchool class
	document.querySelector("#vintage").addEventListener("click", function () {
		video.classList.add("oldSchool");
	});

	// Original: remove the oldSchool class
	document.querySelector("#orig").addEventListener("click", function () {
		video.classList.remove("oldSchool");
	});
});

function updateVolumeInfo() {
	document.querySelector("#volume").textContent = Math.round(video.volume * 100) + "%";
}
