let slideImages = document.querySelectorAll('.slide'), 
    arrowLeft = document.querySelector('#arrow-left'),
    arrowRight = document.querySelector('#arrow-right'),
    currentImage = 0;
    
    
function reset() {
 for(let i = 0; i < slideImages.length; i++) {
    slideImages[i].style.display = 'none';
  }        
}
   
function startSlide() {
 reset(); 
 slideImages[0].style.display = 'block';  
}
 
    
function slideLeft() {
 reset();
 slideImages[currentImage - 1].style.display = 'block';
 currentImage --;
}
    
    
function slideRight() {
 reset();
 slideImages[currentImage + 1].style.display = 'block';
 currentImage ++;
}

    
arrowLeft.addEventListener('click', function() {
 if(currentImage === 0) {
  currentImage = slideImages.length;     
 }  
slideLeft();
});
    
    
arrowRight.addEventListener('click', function() {
 if(currentImage === slideImages.length - 1) {
  currentImage = -1;    
 }   
 slideRight();
});
      
startSlide();