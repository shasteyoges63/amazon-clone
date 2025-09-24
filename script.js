document.addEventListener('DOMContentLoaded', () => {
    const imgs = document.querySelectorAll('.header-slider ul img');
    const prev_btn = document.querySelector('.control_prev');
    const next_btn = document.querySelector('.control_next');

    console.log(prev_btn, next_btn); // Check if these are null or not

    let n = 0;

    function changeSlide() {
        imgs.forEach((img) => {
            img.style.display = 'none';
        });
        imgs[n].style.display = 'block';
    }
    changeSlide();

    if (prev_btn) {
        prev_btn.addEventListener('click', () => {
            n = (n > 0) ? n - 1 : imgs.length - 1;
            changeSlide();
        });
    }

    if (next_btn) {
        next_btn.addEventListener('click', () => {
            n = (n < imgs.length - 1) ? n + 1 : 0;
            changeSlide();
        });
    }
});

const scrollContainer=document.querySelectorAll('.products');
for(const item of scrollContainer){
    item.addEventListener('whell',(evt)=>{
        evt.preventDefault();
        item.scrollLeft +=evt.deltaY;

    });
}

