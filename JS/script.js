document.addEventListener('DOMContentLoaded', ()=>{
  const word = document.querySelector('.word');
  if(!word) return;
  // start animation
  word.classList.add('play');
  // allow clicking the word to replay the staggered animation
  word.addEventListener('click', ()=>{
    word.classList.remove('play');
    // force reflow to restart animations
    void word.offsetWidth;
    word.classList.add('play');
  });
});
