const form=document.getElementById("contactForm");
  form.addEventListener("submit",function(event)
  {
  event.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let valid = true;
    document.getElementById("nameError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("phoneError").innerHTML="";
    document.getElementById("messageError").innerHTML="";
    document.getElementById("success").innerHTML="";
     if(name === ""){
        document.getElementById("nameError").innerHTML =
        "Name is Required";
        valid=false;
    }
      let emailPattern =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){
        document.getElementById("emailError").innerHTML =
        "Email is required";
        valid=false;
    }
    else if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML =
        "Enter valid email";
        valid=false;
    }
      let phonePattern = /^[6-9][0-9]{9}$/;
    if(phone === ""){
        document.getElementById("phoneError").innerHTML =
        "Phone number is required";
        valid=false;
    }
    else if(!phonePattern.test(phone)){
        document.getElementById("phoneError").innerHTML =
        "Enter valid 10 digit phone number";
        valid=false;
    }
      if(message === ""){
        document.getElementById("messageError").innerHTML =
        "Message is required";
        valid=false;
    }
    if(valid){

        document.getElementById("success").innerHTML =
        "Message sent successfully!";

        form.reset();
    }
  })