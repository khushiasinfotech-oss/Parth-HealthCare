// document.addEventListener("DOMContentLoaded", function () {
//   fetch("navbar.html")
//     .then(response => response.text())
//     .then(data => {
//       document.getElementById("navbar").innerHTML = data;
//     })
//     .catch(error => console.error("Navbar load error:", error));
// });

// document.addEventListener("DOMContentLoaded", function() {
//   fetch("footer.html")
//   .then(response => response.text())
//   .then (data => {
//     document.getElementById("footer").innerHTML = data;
//   })
//   .catch (error => console.error ("footer load error :", error))
// });




document.addEventListener("DOMContentLoaded", function () {
  fetch("navbar.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("navbar").innerHTML = data;
      setActiveNavLink();
    })
    .catch(error => console.error("Navbar load error:", error));
});

function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop();

  const navLinks = document.querySelectorAll(".navbar .nav-link");

  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (
      linkPage === currentPage ||
      (currentPage === "" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    }
  });
}

// COUNTER ANIMATION

const counters = document.querySelectorAll('.counter');
const speed = 200;

const runCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;

  const updateCounter = () => {
    const increment = target / speed;

    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count);
      setTimeout(updateCounter, 10);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
};

// Run only when visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));



// 

// document.addEventListener("DOMContentLoaded", () => {
//   const text = "Best Healthcare Services";
//   let i = 0;
//   const speed = 70;
//   const el = document.getElementById("heroTitle");

//   function type() {
//     if (i < text.length) {
//       el.textContent += text[i++];
//       setTimeout(type, speed);
//     }
//   }

//   type();
// });



// Home Page Counter


document.addEventListener("DOMContentLoaded", function () {
  const counter = document.getElementById("count");
  let current = 0;
  const target = 100;
  const speed = 20; // smaller = faster

  const updateCounter = () => {
    if (current <= target) {
      counter.textContent = current;
      current++;
      setTimeout(updateCounter, speed);
    }
  };

  updateCounter();
});

//  Homepage Blink animation

  const text = "Best Healthcare Services";
  const element = document.getElementById("heroTitle");

  let index = 0;
  let isDeleting = false;

  const typingSpeed = 120;
  const deletingSpeed = 80;
  const pauseAfterTyping = 1500;
  const pauseAfterDeleting = 500;

  function typeEffect() {
    if (!isDeleting) {
      element.textContent = text.slice(0, index + 1);
      index++;

      if (index === text.length) {
        setTimeout(() => isDeleting = true,  pauseAfterTyping);
      }
    } else {
      element.textContent = text.slice(0, index - 1);
      index--;

      if (index === 0) {
        setTimeout(() => isDeleting = false,);
      }
    }

    setTimeout(
      typeEffect,
      isDeleting ? deletingSpeed : typingSpeed
    );
  }

  typeEffect();



  // 

  