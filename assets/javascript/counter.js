let count=0;

const counter = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

incrementBtn.addEventListener("click", function(){
    
    if (count >= 0 && count < 20) {
    count++;
    counter.textContent = count;
    counter.style.color = 'green';
    }

});

decrementBtn.addEventListener("click", function(){
    if (count > 0 && count <= 20) {
        count--;
        counter.textContent = count;
        counter.style.color = 'red';
    }
    
    // console.log(count);
});

resetBtn.addEventListener("click", function(){
    count = 0;
    counter.textContent = count;
    counter.style.color = 'black';
});