function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);

const nameSpan = document.getElementById("name");

nameSpan.addEventListener("mouseenter", () => {
    nameSpan.textContent = "Nabiil Alrilo Zhafran Tarigan";
});

nameSpan.addEventListener("mouseleave", () => {
    nameSpan.textContent = "Nabiil";
});