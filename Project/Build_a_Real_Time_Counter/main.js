const count = document.querySelector('#char-count');
const input = document.querySelector('#text-input');

input.addEventListener('input',()=>{
  if(input.value.length>50){
    input.value = input.value.slice(0,50);
  }
    const currCount = input.value.length;

    count.textContent = `Character Count: ${currCount}/50`
  if(currCount===50){
    count.style.color = 'red'
  }
  else{
    count.style.color = ""
  }
})