'use strict';

///////////////////////////////////////
// Modal window
//DOM allows us to make javascript interact with the browser
//We can write Javascript to create, modify and delete HTML elements, set styles, classes and attributes, and listen and respond to events
//DOM tree is generated from an HTML document
//EventTarget has .addEventListener and .removeEventListener
//EventTarget is parent of window document and Elements and so on.These acess the functions of EventTarget through inheritance

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');
const nav = document.querySelector('.nav');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

btnScrollTo.addEventListener('click', function (e) {
  const s1coords = section1.getBoundingClientRect();
  console.log(s1coords); //DOMRect {x: 0, y: 642.4000244140625, width: 768, height: 1918.5, top: 642.4000244140625, …} X and Y axis distance of section--1 from current viewport
  console.log(e.target.getBoundingClientRect()); //DOMRect {x: 30, y: 524.375, width: 110, height: 27.600000381469727, top: 524.375, …} X and Y axis distance of btn--scroll-To from current viewport
  console.log('Current Scroll(x/y)', window.scrollX, window.scrollY);
  console.log(
    'height/width viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth
  );

  //Scrolling
  //   window.scrollTo(
  //     s1coords.left + window.scrollX,
  //     s1coords.top + window.scrollY
  //   );
  //smooth scrolling
  //   window.scrollTo({
  //     left:s1coords.left + window.scrollX,
  //     top:s1coords.top + window.scrollY,
  //     behavior:'smooth',
  //   })
  section1.scrollIntoView({ behavior: 'smooth' });
});

//Page Navigation
// document.querySelectorAll('.nav__link').forEach(function (el) {
//   el.addEventListener('click', function (e) {
//     e.preventDefault();
//     const id = this.getAttribute('href');
//     document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
//   });
// });

//Event Delegation
//1.Add event listener to common parent element
//2.Determine what element originated the event
document.querySelector('.nav__links').addEventListener('click', function (e) {
  // e.preventDefault();
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});
//Tabbed component
const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');

tabsContainer.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  if (!clicked) return;
  //Active Tab
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  clicked.classList.add('operations__tab--active');
  tabsContent.forEach(c => c.classList.remove('operations__content--active'));
  //Activate content
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});

//Passing arguments to event handlers
//menu Fade animation

const handleHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');
    siblings.forEach(el => {
      if (el !== e.target) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};
// document.querySelector('.nav').addEventListener('mouseover', function (e) {
//   handleHover(e, 0.5);
// });
// document.querySelector('.nav').addEventListener('mouseout', function (e) {
//   handleHover(e, 1);
// });
document
  .querySelector('.nav')
  .addEventListener('mouseover', handleHover.bind(0.5));
document
  .querySelector('.nav')
  .addEventListener('mouseout', handleHover.bind(1));

//sticky Navigation
// const initialCoords = section1.getBoundingClientRect();
// console.log(initialCoords);
// window.addEventListener('scroll', function () {
//   console.log(window.scrollY);
//   if (this.window.scrollY > initialCoords.top) {
//     nav.classList.add('sticky');
//   } else {
//     nav.classList.remove('sticky');
//   }
// });
//sticky Navigation: Intersection observer API
const header = document.querySelector('.header');
const navHeight = nav.getBoundingClientRect().height;
const stickyNav = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
};
const headObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
headObserver.observe(header);

//Reveal Sections
const allSections = document.querySelectorAll('.section');
const revealSection = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};
const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15, //section is only revealed when only 15% is visible
});
allSections.forEach(section => {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});
//Lazy Loading images
const imgTargets = document.querySelectorAll('img[data-src]');
const loadImg = function (entries, observer) {
  const [entry] = entries;
  console.log(entry);
  if (!entry.isIntersecting) {
    return;
  }
  console.log(entry.target);
  entry.target.src = entry.target.dataset.src;
  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
};
const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
});
imgTargets.forEach(img => imgObserver.observe(img));

//Slider Component
const slides = document.querySelectorAll('.slide');
const btnLeft = document.querySelector('.slider__btn--left');
const btnRight = document.querySelector('.slider__btn--right');
const dotContainer = document.querySelector('.dots');
let curSlide = 0;
const maxSlide = slides.length;
//0, 100, 200, 300
//-100, 0, 100, 200
//-200, -100, 0, 100
const goToSlide = function (slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
  );
};

const createDots = function () {
  slides.forEach(function (_, i) {
    dotContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${i}"></button>`
    );
  });
};
createDots();
const activateDot = function (slide) {
  document.querySelectorAll('.dots__dot').forEach(dot => {
    dot.classList.remove('dots__dot--active');
  });
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
};
activateDot(0);
goToSlide(0);
const nextSlide = function () {
  if (curSlide === maxSlide - 1) {
    curSlide = 0;
  } else {
    curSlide++;
  }
  goToSlide(curSlide);
  activateDot(curSlide);
};
const prevSlide = function () {
  if (curSlide === 0) {
    curSlide = maxSlide - 1;
  } else {
    curSlide--;
  }
  goToSlide(curSlide);
  activateDot(curSlide);
};
btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

dotContainer.addEventListener('click', function (e) {
  console.log(e.target);
  if (e.target.classList.contains('dots__dot')) {
    const curSlide = Number(e.target.dataset.slide);
    goToSlide(curSlide);
    activateDot(curSlide);
  }
});

//Regualar(end of body) vs Async in head vs Defer in head (Loading scripts)
//Regular: Scripts are fetched and executed after the HTML is completely parsed.

//Async in head: Scripts are fetched asynchronously and executed immediately
// Usually the DOMContentLoaded event waits for all scripts to execute, except for async scripts
//scripts are not guaranteed to execute in order.

//Defer in head: Scripts are fetched asynchronously and executed after HTML is completely parsed
//DOMContentLoaded event fires after defer script is executed.
//Script are executed in order
//This is overall best solution

//DOM Traversing
//Query Selector works on both documents and elements
//Going Downwards:child
// const h1 = document.querySelector('h1');
// console.log(h1.querySelectorAll('.highlight')); //NodeList(2) [span.highlight, span.highlight]
// console.log(h1.childNodes); //NodeList(9) [text, comment, text, span.highlight, text, br, text, span.highlight, text]
// console.log(h1.children); //HTMLCollection(3) [span.highlight, br, span.highlight] works on direct children
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'orangered';

// //Going upwards:parent
// console.log(h1.parentNode); //<div class="header__title">...</div>
// console.log(h1.parentElement); //<div class="header__title">...</div>
// console.log(h1.closest('.header')); //<header class="header">...</header> gets parent irrespective of how far it is

// //Going sideways
// console.log(h1.previousElementSibling); //null
// console.log(h1.nextElementSibling); //<h4>A simpler banking Experience for a simple life</h4>
// console.log(h1.parentElement.children); //HTMLCollection(4) [h1, h4, button.btn--text.btn--scroll-to, img.header__img]

// //selecting Element
// console.log(document.documentElement); //It Selects entire webpage of document(entire HTML)
// console.log(document.head); //It selects head
// console.log(document.body); //It selects body

// const header = document.querySelector('.header');
// const allSections = document.querySelectorAll('.section'); //returns NodeList
// console.log(allSections);
// document.getElementById('section--1');
// const allButtons = document.getElementsByTagName('button'); //returns HTML Collection it is live collection and changes when DOM changes and viceversa for NodeList
// console.log(allButtons);
// console.log(document.getElementsByClassName('btn')); // also returns HTML Collection

// //Creating and Inserting Elements
// const message = document.createElement('div');
// message.classList.add('cookie-message');

// message.innerHTML =
//   'we use cookies for better functionality. <button class="btn btn--close-cookie">Got it !</button>';
// //header.prepend(message); //message is added as first child of the header
// header.append(message); // message is added as last child of the header and message is a live element and is shown only once before prepend and after append
// // header.append(message.cloneNode(true)); // when we want to add message multiple times
// //header.before(message); //message is inserted before header
// //header.after(message); //message is inserted after header

// //Delete Elements
// document
//   .querySelector('.btn--close-cookie')
//   .addEventListener('click', function (e) {
//     //message.remove();
//     message.parentElement.removeChild(message);
//   });

// //Styles
// message.style.backgroundColor = '#37383d';
// message.style.width = '120%';

// message.style.height =
//   Number.parseFloat(getComputedStyle(message).height) + 30 + 'px';

// document.documentElement.style.setProperty('--color-primary', 'orangered');

// //Attributes
// const logo = document.querySelector('.nav__logo');
// console.log(logo.alt);
// console.log(logo.src);
// console.log(logo.className);

// //Non-standard
// console.log(logo.designer); //undefined
// console.log(logo.getAttribute('designer')); //Jonas
// logo.setAttribute('company', 'bankist');

// const link = document.querySelector('.nav__link--btn');
// console.log(link.href); //http://127.0.0.1:5500/11-Advanced-DOM/index.html#
// console.log(link.getAttribute('href')); //#

// //Data attributes
// console.log(logo.dataset.versionNumber); //3.0

// //classes
// logo.classList.add('c', 'a');
// logo.classList.remove('c', 'a');
// logo.classList.toggle('c');
// logo.classList.contains('c');

// const h1 = document.querySelector('h1');
// const alertH1 = function (e) {
//   alert('You are reading heading!!');
// };
// h1.addEventListener('mouseenter', alertH1);
// //h1.removeEventListener('mouseenter', alertH1);
// setTimeout(() => {
//   h1.removeEventListener('mouseenter', alertH1);
// }, 5000);

//Event Propagation: Bubbling and Capturing
//When an event occurs in the DOM (like clicking a button), it doesn't just run on that one element.
//Instead, it propagates through the DOM in three phases:
// 1.Capturing Phase (Trickling Down)
// The event starts from the window and travels down to the target element.
// 2.Target Phase
// The event reaches the actual target element (e.g., a clicked button).
// This phase always happens, regardless of capturing or bubbling.
// 3.Bubbling Phase (Bubbling Up)
// The event bubbles back up from the target element to the window.

// const randomInt = (min, max) => {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// };
// const randomColor = () => {
//   return `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)},${randomInt(0, 255)})`;
// };
// document.querySelector('.nav__link').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log(randomColor());
//   console.log('LINK', e.target, e.currentTarget);
//   console.log(this === e.currentTarget); //In Event handlers This always points to the element on which event is called(True).
//   //Stop Event Propagation
//   //e.stopPropagation();
// });
// document.querySelector('.nav__links').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('Container', e.target, e.currentTarget);
//   console.log(this === e.currentTarget); //In Event handlers This always points to the element on which event is called(True).
// });
// document.querySelector('.nav').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('nav', e.target, e.currentTarget);
//   console.log(this === e.currentTarget); //In Event handlers This always points to the element on which event is called(True).
// });
//addEventListener doesn't capture events during the capture phase and it does capture  in the bubbling phase
//To capture the events during the capture phase then we should add third parameter in addEventListener and set to true.
// | Property          | Description                                                                                |
// | ----------------- | ------------------------------------------------------------------------------------------ |
// | `e.target`        | The **actual element** that triggered the event (i.e., the deepest clicked element).       |
// | `e.currentTarget` | The element **currently handling** the event (i.e., where the event listener is attached). |
