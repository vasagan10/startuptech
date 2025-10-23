let clickmenu = document.getElementById("clickmenu");
let barnav = document.getElementById("navbar");

let toggleicon = document.querySelector(".toggle i");

clickmenu.addEventListener("click",()=>{
  barnav.classList.toggle("show");

  if(barnav.classList.contains("show")){
      clickmenu.classList.remove("bx bx-menu");
      clickmenu.classList.add("bx-x")
  }
  else{
        clickmenu.classList.add("bx bx-menu");
      clickmenu.classList.remove("bx-x")
  }
});

























let mydata = document.getElementById("contactlistform");
mydata.addEventListener("submit", (event) =>{
  event.preventDefault();

  let name = document.getElementById("fullname").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("Email").value.trim();
  let message = document.getElementById("Message").value.trim();

  let isValid = true;
  let errorName = document.getElementById("errorname");
  let errorPhone = document.getElementById("errorphone");
  let errorEmail = document.getElementById("erroremail");
  let errorMessage = document.getElementById("errormessage");
  
  if (!name) {
    errorName.textContent = "Please fill the Name field";
    isValid = false;
  }
  let phonePattern = /^[6-9]\d{9}$/;
  if (!phone) {
    errorPhone.textContent = "Please fill the Phone field";
    isValid = false;
  }
  else if (!phonePattern.test(phone)) {
    errorPhone.textContent = "Please enter a valid Phone number";
    isValid = false;
  }
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errorEmail.textContent = "Please fill the Email field";
    isValid = false;
  }
  else if (!emailPattern.test(email)) {
    errorEmail.textContent = "Please enter a valid Email address";
    isValid = false;
  }
  if (!message) {
    errorMessage.textContent = "Please fill the Message field";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    console.log(name);
    console.log(phone);
    console.log(email);
    console.log(message);
  }

  mydata.reset();
});