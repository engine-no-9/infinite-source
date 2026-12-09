const toggled = document.querySelector("#hamburger-toggle");
const overlayed = document.querySelector("#menu-overlay");



const expandOverlay = (expand) => {

toggled.classList.toggle("expanded", expand);
overlayed.classList.toggle("expanded", expand);

if (expand) {

  console.log(expand);
  document.body.style.overflow = "hidden";

} else {
   document.body.style.overflow = "";
}

};


toggled.addEventListener("click", () => {

const isExpanded = toggled.matches('.expanded');
expandOverlay(!isExpanded);

});



// const links = overlayed.querySelectorAll(".menu-link");

// for (const link of links) {
//   link.addEventListener("click", () => setOpen(false));
// }



// Array.from(overlay.querySelectorAll(".menu-link")).filter((link) => {
//   link.addEventListener("click", () => setOpen(false));
//   return true;
// });




