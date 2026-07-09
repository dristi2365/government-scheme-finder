// =================================
// Eligibility Form Logic
// =================================


const form = document.getElementById(
    "eligibilityForm"
);



if(form){


form.addEventListener(
"submit",
function(event){


event.preventDefault();



const userData = {


age:
document.getElementById("age").value,


income:
document.getElementById("income").value,


occupation:
document.getElementById("occupation").value,


location:
document.getElementById("location").value,


disability:
document.getElementById("disability").value,


category:
document.getElementById("category").value,


userType:
document.getElementById("userType").value


};




// Save data temporarily

localStorage.setItem(
"userProfile",
JSON.stringify(userData)
);




// Later replace with API call

console.log(
"User Profile:",
userData
);



// Redirect to results page

window.location.href="results.html";



});


}