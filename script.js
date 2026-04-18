function downloadResume() {
    window.open("resume.pdf", "_blank");
}

function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}

function sendMessage() {
    alert("Message sent successfully!");
}

function openResume() {
    document.getElementById("resumeModal").style.display = "block";
}

function closeResume() {
    document.getElementById("resumeModal").style.display = "none";
}

function openCert(file) {
    document.getElementById("certModal").style.display = "block";
    document.getElementById("certImage").src = file;
}

function closeCert() {
    document.getElementById("certModal").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("certModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}