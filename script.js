/* CONTACT → WhatsApp */
document.getElementById("contactForm").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

let text =
"New Inquiry%0A%0A" +
"Name: " + name + "%0A" +
"Email: " + email + "%0A" +
"Message: " + message;

window.open("https://wa.me/919822285233?text=" + text, "_blank");
this.reset();
});

/* FAQ Toggle */
document.querySelectorAll(".faq-item").forEach(item=>{
item.addEventListener("click",()=>{
let answer = item.querySelector(".faq-a");
answer.style.display = answer.style.display === "block" ? "none" : "block";
});
});

/* Review System */
document.getElementById("reviewForm").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("reviewName").value;
let review = document.getElementById("reviewText").value;

let card = document.createElement("div");
card.className="card";
card.innerHTML="<h3>"+name+"</h3><p>"+review+"</p>";

document.getElementById("reviewList").prepend(card);

let text =
"New Review%0A%0A" +
"Name: " + name + "%0A" +
"Review: " + review;

window.open("https://wa.me/919822285233?text=" + text, "_blank");

this.reset();
});