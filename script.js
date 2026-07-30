/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 1
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       LOADER
    ========================== */

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loader) {
                loader.classList.add("hide");
            }
        }, 600);
    });


    /* ==========================
       STICKY HEADER
    ========================== */

    const header = document.querySelector(".header");

    function headerScroll() {
        if (window.scrollY > 50) {
            header?.classList.add("active");
        } else {
            header?.classList.remove("active");
        }
    }

    window.addEventListener("scroll", headerScroll);
    headerScroll();


    /* ==========================
       DARK MODE
    ========================== */

    const themeBtn = document.querySelector(".theme-btn");

    function enableDark() {
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");

        if (themeBtn) {
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    function enableLight() {
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");

        if (themeBtn) {
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    if (localStorage.getItem("theme") === "dark") {
        enableDark();
    } else {
        enableLight();
    }

    themeBtn?.addEventListener("click", () => {

        if (document.body.classList.contains("dark")) {
            enableLight();
        } else {
            enableDark();
        }

    });


    /* ==========================
       MOBILE MENU
    ========================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".nav-menu");

    menuBtn?.addEventListener("click", () => {

        navMenu?.classList.toggle("active");

        menuBtn.classList.toggle("open");

        if (menuBtn.classList.contains("open")) {
            menuBtn.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }

    });


    /* ==========================
       CLOSE MENU
    ========================== */

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu?.classList.remove("active");

            menuBtn.classList.remove("open");

            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

        });

    });


    /* ==========================
       SCROLL TOP
    ========================== */

    const topBtn = document.querySelector(".top-btn");

    function scrollTopButton() {

        if (window.scrollY > 400) {
            topBtn?.classList.add("show");
        } else {
            topBtn?.classList.remove("show");
        }

    }

    window.addEventListener("scroll", scrollTopButton);
    scrollTopButton();

    topBtn?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 2
Hero + Scroll Reveal + Active Menu + Smooth Scroll
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      HERO COUNTER ANIMATION
    ====================================*/

    const counters = document.querySelectorAll(".counter");

    function startCounters() {

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);

            let current = 0;

            const speed = Math.max(10, Math.floor(target / 120));

            const update = () => {

                current += speed;

                if (current >= target) {

                    counter.textContent = target + "+";

                } else {

                    counter.textContent = current + "+";

                    requestAnimationFrame(update);

                }

            };

            update();

        });

    }

    let counterStarted = false;

    const heroSection = document.querySelector(".hero");

    function checkCounter() {

        if (!heroSection) return;

        const top = heroSection.getBoundingClientRect().top;

        if (top < window.innerHeight - 150 && !counterStarted) {

            counterStarted = true;

            startCounters();

        }

    }

    window.addEventListener("scroll", checkCounter);

    checkCounter();


    /*====================================
      SCROLL REVEAL
    ====================================*/

    const revealItems = document.querySelectorAll(

        ".fade-up,.portfolio-card,.price-card,.review-card,.faq-item,.info-card"

    );

    function revealAnimation() {

        revealItems.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                item.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", revealAnimation);

    revealAnimation();


    /*====================================
      ACTIVE NAVIGATION
    ====================================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-menu a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });


    /*====================================
      SMOOTH SCROLL
    ====================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e) {

            const id = this.getAttribute("href");

            const target = document.querySelector(id);

            if (!target) return;

            e.preventDefault();

            window.scrollTo({

                top: target.offsetTop - 80,

                behavior: "smooth"

            });

        });

    });


    /*====================================
      IMAGE LAZY EFFECT
    ====================================*/

    const images = document.querySelectorAll("img[data-src]");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const img = entry.target;

                img.src = img.dataset.src;

                img.removeAttribute("data-src");

                observer.unobserve(img);

            }

        });

    });

    images.forEach(img => observer.observe(img));


    /*====================================
      PARALLAX HERO
    ====================================*/

    const heroImage = document.querySelector(".hero-image img");

    window.addEventListener("scroll", () => {

        if (!heroImage) return;

        const y = window.scrollY * 0.15;

        heroImage.style.transform = `translateY(${y}px)`;

    });

});

/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 3
Portfolio + CTA + Pricing Effects
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      PORTFOLIO HOVER EFFECT
    ====================================*/

    const portfolioCards = document.querySelectorAll(".portfolio-card");

    portfolioCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px) scale(1.02)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });


    /*====================================
      PORTFOLIO LIGHTBOX
    ====================================*/

    const portfolioImages = document.querySelectorAll(".portfolio-card img");

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img src="" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector("img");

    portfolioImages.forEach(img => {

        img.addEventListener("click", () => {

            lightbox.classList.add("show");

            lightboxImg.src = img.src;

            document.body.style.overflow = "hidden";

        });

    });

    lightbox.addEventListener("click", (e) => {

        if (
            e.target.classList.contains("lightbox") ||
            e.target.classList.contains("lightbox-close")
        ) {

            lightbox.classList.remove("show");

            document.body.style.overflow = "";

        }

    });


    /*====================================
      PRICING CARD EFFECT
    ====================================*/

    const pricingCards = document.querySelectorAll(".price-card");

    pricingCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            pricingCards.forEach(c => c.classList.remove("active"));

            card.classList.add("active");

        });

    });


    /*====================================
      CTA BUTTON RIPPLE
    ====================================*/

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function(e) {

            const circle = document.createElement("span");

            const diameter = Math.max(this.clientWidth, this.clientHeight);

            circle.style.width = diameter + "px";
            circle.style.height = diameter + "px";

            circle.style.left =
                e.clientX - this.getBoundingClientRect().left - diameter / 2 + "px";

            circle.style.top =
                e.clientY - this.getBoundingClientRect().top - diameter / 2 + "px";

            circle.className = "ripple";

            this.appendChild(circle);

            setTimeout(() => {

                circle.remove();

            }, 600);

        });

    });


    /*====================================
      PORTFOLIO AUTO FADE
    ====================================*/

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: .2

    });

    portfolioCards.forEach(card => {

        card.style.opacity = "0";

        card.style.transform = "translateY(60px)";

        card.style.transition = ".7s";

        observer.observe(card);

    });


    /*====================================
      BUTTON HOVER SOUND SUPPORT
    ====================================*/

    document.querySelectorAll(".btn").forEach(btn => {

        btn.addEventListener("mouseenter", () => {

            btn.style.transition = ".3s";

            btn.style.transform = "translateY(-4px)";

        });

        btn.addEventListener("mouseleave", () => {

            btn.style.transform = "";

        });

    });


    /*====================================
      PERFORMANCE
    ====================================*/

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                ticking = false;

            });

            ticking = true;

        }

    });

});

/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 4
Contact + EmailJS + FAQ + Floating Buttons
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      FAQ ACCORDION
    ====================================*/

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const answer = item.querySelector(".faq-answer");
        const icon = item.querySelector(".faq-icon");

        if(answer){
            answer.style.maxHeight = "0px";
            answer.style.overflow = "hidden";
            answer.style.transition = ".4s";
        }

        item.addEventListener("click", () => {

            faqItems.forEach(other => {

                if(other !== item){

                    other.classList.remove("active");

                    const a = other.querySelector(".faq-answer");

                    if(a){
                        a.style.maxHeight = "0px";
                    }

                    const i = other.querySelector(".faq-icon");

                    if(i){
                        i.classList.remove("rotate");
                    }

                }

            });

            item.classList.toggle("active");

            if(answer){

                if(item.classList.contains("active")){

                    answer.style.maxHeight =
                    answer.scrollHeight + "px";

                }else{

                    answer.style.maxHeight="0px";

                }

            }

            if(icon){

                icon.classList.toggle("rotate");

            }

        });

    });
















    document.querySelectorAll(".faq-item").forEach(item=>{

item.addEventListener("click",()=>{

const answer=item.querySelector("p");

if(answer.style.display==="block"){

answer.style.display="none";

}else{

document.querySelectorAll(".faq-item p").forEach(text=>{

text.style.display="none";

});

answer.style.display="block";

}

});

});

document.querySelectorAll(".faq-item p").forEach(text=>{

text.style.display="none";

});


    /*====================================
      CONTACT FORM
    ====================================*/

    const form=document.getElementById("contactForm");

    if(form){

        form.addEventListener("submit",function(e){

            e.preventDefault();

            const name=this.querySelector("[name=name]");
            const email=this.querySelector("[name=email]");
            const phone=this.querySelector("[name=phone]");
            const message=this.querySelector("[name=message]");

            if(name.value.trim()===""){

                toast("Enter your name","error");

                name.focus();

                return;

            }

            if(email.value.trim()===""){

                toast("Enter your email","error");

                email.focus();

                return;

            }

            if(message.value.trim()===""){

                toast("Enter your message","error");

                message.focus();

                return;

            }

            emailjs.sendForm(

                "YOUR_SERVICE_ID",

                "YOUR_TEMPLATE_ID",

                this

            )

            .then(()=>{

                toast("Message Sent Successfully","success");

                form.reset();

            })

            .catch(()=>{

                toast("Failed to send message","error");

            });

        });

    }


    /*====================================
      FLOATING BUTTONS
    ====================================*/

    const topBtn=document.querySelector(".top-btn");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>300){

            topBtn?.classList.add("show");

        }else{

            topBtn?.classList.remove("show");

        }

    });

    topBtn?.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });


    /*====================================
      SCROLL PROGRESS BAR
    ====================================*/

    const progress=document.createElement("div");

    progress.className="scroll-progress";

    document.body.appendChild(progress);

    window.addEventListener("scroll",()=>{

        const total=

        document.documentElement.scrollHeight-

        window.innerHeight;

        const current=

        (window.scrollY/total)*100;

        progress.style.width=current+"%";

    });


    /*====================================
      TOAST
    ====================================*/

    function toast(text,type){

        const box=document.createElement("div");

        box.className="toast "+type;

        box.innerHTML=text;

        document.body.appendChild(box);

        setTimeout(()=>{

            box.classList.add("show");

        },100);

        setTimeout(()=>{

            box.classList.remove("show");

            setTimeout(()=>{

                box.remove();

            },300);

        },3000);

    }


    /*====================================
      INPUT ANIMATION
    ====================================*/

    document.querySelectorAll("input,textarea").forEach(input=>{

        input.addEventListener("focus",()=>{

            input.parentElement?.classList.add("focus");

        });

        input.addEventListener("blur",()=>{

            if(input.value===""){

                input.parentElement?.classList.remove("focus");

            }

        });

    });


    /*====================================
      WHATSAPP BUTTON
    ====================================*/

    const whatsapp=document.querySelector(".whatsapp-btn");

    whatsapp?.addEventListener("click",()=>{

        window.open(

        "https://wa.me/91YOURNUMBER",

        "_blank"

        );

    });


    /*====================================
      CALL BUTTON
    ====================================*/

    const call=document.querySelector(".call-btn");

    call?.addEventListener("click",()=>{

        window.location.href="tel:+91YOURNUMBER";

    });

});

/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 5
Premium Animations + Cursor + Portfolio Filter +
Typing Effect + Stats + Performance
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      TYPING EFFECT
    ====================================*/

    const typing = document.querySelector(".typing");

    if (typing) {

        const words = [
            "Professional Websites",
            "Business Websites",
            "Ecommerce Websites",
            "School Websites",
            "Hospital Websites",
            "Restaurant Websites",
            "Real Estate Websites",
            "Travel Websites"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const current = words[wordIndex];

            if (!deleting) {

                typing.textContent =
                    current.substring(0, charIndex++);

                if (charIndex > current.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1500);

                    return;

                }

            } else {

                typing.textContent =
                    current.substring(0, charIndex--);

                if (charIndex < 0) {

                    deleting = false;

                    wordIndex++;

                    if (wordIndex >= words.length)
                        wordIndex = 0;

                }

            }

            setTimeout(typeEffect, deleting ? 40 : 90);

        }

        typeEffect();

    }


    /*====================================
      CUSTOM CURSOR
    ====================================*/

    const cursor = document.querySelector(".cursor");

    if (cursor) {

        document.addEventListener("mousemove", e => {

            cursor.style.left = e.clientX + "px";

            cursor.style.top = e.clientY + "px";

        });

    }


    /*====================================
      PORTFOLIO FILTER
    ====================================*/

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const portfolioItems =
        document.querySelectorAll(".portfolio-card");

    filterButtons.forEach(btn => {

        btn.addEventListener("click", () => {

            filterButtons.forEach(b =>
                b.classList.remove("active"));

            btn.classList.add("active");

            const value = btn.dataset.filter;

            portfolioItems.forEach(item => {

                if (
                    value === "all" ||
                    item.dataset.category === value
                ) {

                    item.style.display = "block";

                    setTimeout(() => {

                        item.style.opacity = "1";

                        item.style.transform =
                            "scale(1)";

                    }, 150);

                } else {

                    item.style.opacity = "0";

                    item.style.transform =
                        "scale(.9)";

                    setTimeout(() => {

                        item.style.display = "none";

                    }, 250);

                }

            });

        });

    });


    /*====================================
      NUMBER COUNTER
    ====================================*/

    const numbers =
        document.querySelectorAll(".count");

    function animateNumber() {

        numbers.forEach(num => {

            if (num.dataset.done) return;

            num.dataset.done = true;

            const target =
                parseInt(num.dataset.target);

            let current = 0;

            const timer = setInterval(() => {

                current += Math.ceil(target / 100);

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                num.textContent = current + "+";

            }, 20);

        });

    }

    const statSection =
        document.querySelector(".stats");

    if (statSection) {

        const statObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateNumber();

                    }

                });

            });

        statObserver.observe(statSection);

    }


    /*====================================
      PAGE VISIBILITY
    ====================================*/

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                document.title =
                    "Come Back 😊 | Material Hub Studio";

            } else {

                document.title =
                    "Material Hub Studio";

            }

        }
    );


    /*====================================
      IMAGE HOVER ZOOM
    ====================================*/

    document.querySelectorAll(".zoom-img")
        .forEach(img => {

            img.addEventListener("mousemove", e => {

                const rect =
                    img.getBoundingClientRect();

                const x =
                    e.clientX - rect.left;

                const y =
                    e.clientY - rect.top;

                img.style.transformOrigin =
                    x + "px " + y + "px";

                img.style.transform =
                    "scale(1.15)";

            });

            img.addEventListener("mouseleave", () => {

                img.style.transform =
                    "scale(1)";

            });

        });


    /*====================================
      AUTO YEAR
    ====================================*/

    const year =
        document.getElementById("year");

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }


    /*====================================
      PERFORMANCE
    ====================================*/

    window.addEventListener("resize", () => {

        document.body.classList.remove(
            "menu-open"
        );

    });

});

/*==================================================
MATERIAL HUB STUDIO
SCRIPT.JS
PART 6 (FINAL)
Premium Effects + Mouse Parallax + Hero Animation
Performance + Initialization
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      HERO PARALLAX
    ====================================*/

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.addEventListener("mousemove", (e) => {

            const x =
                (window.innerWidth / 2 - e.pageX) / 35;

            const y =
                (window.innerHeight / 2 - e.pageY) / 35;

            hero.style.backgroundPosition =
                `${x}px ${y}px`;

        });

    }

    /*====================================
      FLOATING ELEMENTS
    ====================================*/

    document.querySelectorAll(".floating").forEach((item) => {

        let angle = 0;

        function animate() {

            angle += 0.02;

            item.style.transform =

                `translateY(${Math.sin(angle) * 12}px)`;

            requestAnimationFrame(animate);

        }

        animate();

    });

    /*====================================
      MOUSE PARALLAX
    ====================================*/

    document.addEventListener("mousemove", (e) => {

        document.querySelectorAll(".parallax").forEach(layer => {

            const speed =
                layer.dataset.speed || 20;

            const x =
                (window.innerWidth - e.pageX * speed) / 100;

            const y =
                (window.innerHeight - e.pageY * speed) / 100;

            layer.style.transform =
                `translate(${x}px,${y}px)`;

        });

    });

    /*====================================
      BUTTON GLOW
    ====================================*/

    document.querySelectorAll(".btn").forEach(btn => {

        btn.addEventListener("mouseenter", () => {

            btn.style.boxShadow =
                "0 0 30px rgba(79,70,229,.45)";

        });

        btn.addEventListener("mouseleave", () => {

            btn.style.boxShadow = "";

        });

    });

    /*====================================
      CARD HOVER
    ====================================*/

    document.querySelectorAll(
        ".portfolio-card,.price-card,.review-card"
    ).forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            card.style.background =
                `radial-gradient(circle at ${x}px ${y}px,
                rgba(79,70,229,.10),
                var(--card) 70%)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.background = "";

        });

    });

    /*====================================
      SCROLL ANIMATION
    ====================================*/

    const animationObserver =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        }, {

            threshold: .15

        });

    document.querySelectorAll(

        ".animate,.section-title,.hero-content,.hero-image"

    ).forEach(item => {

        animationObserver.observe(item);

    });

    /*====================================
      PRELOADER REMOVE
    ====================================*/

    window.addEventListener("load", () => {

        const loader =
            document.querySelector(".loader");

        if (loader) {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 600);

        }

    });












/*=========================================
CUSTOM CURSOR GLOW
=========================================*/

const cursor=document.createElement("div");

cursor.style.cssText=`

position:fixed;
width:18px;
height:18px;
background:#3b82f6;
border-radius:50%;
filter:blur(8px);
pointer-events:none;
z-index:999999;
opacity:.85;
transition:transform .08s linear;

`;

document.body.appendChild(cursor);

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX-9+"px";

cursor.style.top=e.clientY-9+"px";

});




    /*====================================
      DISABLE RIGHT CLICK (OPTIONAL)
    ====================================*/

    /*
    document.addEventListener("contextmenu",
    e => e.preventDefault());
    */

    /*====================================
      LAZY BACKGROUND
    ====================================*/

    document.querySelectorAll("[data-bg]").forEach(item => {

        const bg = item.dataset.bg;

        item.style.backgroundImage =

            `url(${bg})`;

    });

    /*====================================
      PAGE LOADED
    ====================================*/

    document.body.classList.add("loaded");

    console.log(
        "%cMaterial Hub Studio Loaded Successfully",
        "color:#4f46e5;font-size:16px;font-weight:bold"
    );

});
























































