// ==========================
// Smooth Scroll Effect
// ==========================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        if(this.getAttribute('href').startsWith("#")){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute('href'));

            if(target){

                window.scrollTo({

                    top:target.offsetTop-80,

                    behavior:'smooth'

                });

            }

        }

    });

});

// ==========================
// Header Shadow
// ==========================

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>50){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.08)";

    }

});

// ==========================
// Fade Animation
// ==========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".service-card,.about,.gallery img,.contact-box div").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});