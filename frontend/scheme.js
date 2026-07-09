// =================================
// Scheme Detail Logic
// =================================



const applyButton =
document.querySelector(
".cta .btn"
);



if(applyButton){


applyButton.addEventListener(
"click",
()=>{


alert(
"Redirecting to official government portal..."
);


});


}




// Future dynamic scheme loading


const schemeData={


name:
"Farmer Support Scheme",


benefit:
"Financial Assistance",


category:
"Agriculture"


};



console.log(
"Scheme:",
schemeData
);