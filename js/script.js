
//    NAVBAR BACKGROUND CHANGE


const navbar = document.querySelector(".main-navbar");


window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("navbar-scrolled");

    } else {

        navbar.classList.remove("navbar-scrolled");

    }

});

//    SCROLL REVEAL ANIMATION


const revealElements = document.querySelectorAll(
    ".pillar-box, .focus-card, .grant-section, .event-card"
);



const revealOnScroll = () => {


    const windowHeight = window.innerHeight;


    revealElements.forEach(element => {


        const elementTop = element.getBoundingClientRect().top;



        if (elementTop < windowHeight - 80) {

            element.classList.add("show");

        }


    });


};



window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();






//    CLOSE MOBILE MENU AFTER CLICK



const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);


const menu = document.querySelector(
    "#mainMenu"
);



navLinks.forEach(link => {


    link.addEventListener(
        "click",
        () => {


            if (menu.classList.contains("show")) {


                const collapse =
                    bootstrap.Collapse.getInstance(menu);


                collapse.hide();


            }


        }
    );


});






//    ACTIVE NAV LINK



const sections = document.querySelectorAll(
    "section"
);



window.addEventListener(
    "scroll",
    () => {


        let current = "";



        sections.forEach(section => {


            const sectionTop =
                section.offsetTop - 120;



            if (
                window.scrollY >= sectionTop
            ) {

                current = section.getAttribute("id");

            }


        });



        navLinks.forEach(link => {


            link.classList.remove("active");



            if (
                link.getAttribute("href")
                === "#" + current
            ) {

                link.classList.add("active");

            }


        });


    }
);






//    BUTTON HOVER EFFECT



const buttons =
    document.querySelectorAll(".btn-main");



buttons.forEach(button => {


    button.addEventListener(
        "mouseenter",
        () => {

            button.style.letterSpacing = "1px";

        }
    );



    button.addEventListener(
        "mouseleave",
        () => {

            button.style.letterSpacing = "0";

        }
    );


});