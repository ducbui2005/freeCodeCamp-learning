const themes = [
  {name:"light",message:"Hello sunshine — Light theme is on!"},
  {
    name:"dark",
    message:"The night is yours — Dark theme is on!"
  },
  {
    name:"ocean",
    message:"Blue skies and high tides — Ocean theme is on!"
  },
  {
    name:"nord",
    message:"The frost has settled - Nord theme is on!"
  }
]
const nameThemes=document.querySelectorAll('li')
const switcher = document.querySelector("#theme-switcher-button")
const dropdown = document.querySelector('#theme-dropdown')
const statusEl = document.querySelector('[aria-live="polite"]')
const bodyEl = document.querySelector('body')

switcher.addEventListener('click',()=>{
  const expanded = switcher.getAttribute('aria-expanded') === 'true';
  switcher.setAttribute('aria-expanded',String(!expanded));
  dropdown.hidden = expanded
})
nameThemes.forEach(item => {
  item.addEventListener('click',()=>{
    const selected = item.textContent.trim().toLowerCase();
    const currentTheme = themes.find(p=>p.name===selected);

    if(currentTheme){
      document.body.className = `theme-${currentTheme.name}`
      statusEl.textContent = currentTheme.message 
    }
    dropdown.hidden = true;
    switcher.setAttribute('aria-expanded','false');
  })
})