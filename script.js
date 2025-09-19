// ===== 1. Smooth Scrolling =====
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        if(this.hash !== ""){
            e.preventDefault();
            const target = document.querySelector(this.hash);
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== 2. Collapsible Chapters =====
// All chapters have class "chapter"
const chapters = document.querySelectorAll('.chapter h2');

chapters.forEach(chapterTitle => {
    chapterTitle.style.cursor = "pointer"; // Show pointer
    chapterTitle.addEventListener('click', () => {
        const content = chapterTitle.nextElementSibling; // next element after h2
        if(content.style.display === "none"){
            content.style.display = "block";
        } else {
            content.style.display = "none";
        }
    });
});

// ===== 3. Image Popup/Zoom =====
const figures = document.querySelectorAll('figure img');

figures.forEach(img => {
    img.style.cursor = "pointer"; // pointer
    img.addEventListener('click', () => {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.style.position = "fixed";
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.backgroundColor = "rgba(0,0,0,0.8)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = 1000;

        // Create large image
        const largeImg = document.createElement('img');
        largeImg.src = img.src;
        largeImg.style.maxWidth = "90%";
        largeImg.style.maxHeight = "90%";
        largeImg.style.border = "5px solid white";
        largeImg.style.borderRadius = "10px";

        overlay.appendChild(largeImg);
        document.body.appendChild(overlay);

        // Remove overlay on click
        overlay.addEventListener('click', () => {
            overlay.remove();
        });
    });
});

// ===== 4. Optional: Show alert on page load =====
window.onload = function() {
    console.log("MyCast website loaded!");
}
