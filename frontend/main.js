// ===============================
// GovScheme AI - Main JS
// ===============================


// FAQ Accordion

const faqItems = document.querySelectorAll(".faq-item");


faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");


    if(question){

        question.addEventListener("click",()=>{

            item.classList.toggle("active");

        });

    }

});




// Scroll animation

const animatedElements = document.querySelectorAll(
    ".feature-card, .step, .scheme-card, .stat-card"
);


const observer = new IntersectionObserver(
(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("slide-up");

        }

    });

},
{
    threshold:0.15
});


animatedElements.forEach(element=>{

    observer.observe(element);

});





// Back to top button

const backButton = document.querySelector(".back-top");


window.addEventListener("scroll",()=>{


    if(backButton){

        if(window.scrollY > 400){

            backButton.classList.add("show");

        }

        else{

            backButton.classList.remove("show");

        }

    }


});



if(backButton){

    backButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}