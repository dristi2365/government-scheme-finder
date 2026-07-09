// =====================================
// Results Page Logic
// =====================================



const profile =
JSON.parse(
localStorage.getItem("userProfile")
);



if(profile){

console.log(
"Profile received:",
profile
);


}





// Search Function


const searchInput =
document.querySelector(
".search-box input"
);



const cards =
document.querySelectorAll(
".scheme-card"
);



if(searchInput){


searchInput.addEventListener(
"keyup",
()=>{


const value =
searchInput.value.toLowerCase();



cards.forEach(card=>{


const text =
card.innerText.toLowerCase();



if(
text.includes(value)
){


card.style.display="block";


}

else{


card.style.display="none";


}


});



});


}






// Simulated AI matching


function calculateMatch(){


const scores=[
95,
88,
82
];


cards.forEach(
(card,index)=>{


const score =
card.querySelector(
".match-score"
);


if(score){

score.innerHTML =
scores[index]+"% Match";

}


});


}


calculateMatch();