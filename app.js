


function closepreloader(){
    document.getElementById("preloader").style.display = "none";

}
window.addEventListener("load",function(){
setTimeout(closepreloader, 1000)
})




// Get the toggle button
const modeToggle = document.getElementById('mode-toggle')
// Toggle function
function toggleMode() {
    document.body.classList.toggle('dark-mode')
    localStorage.setItem('mode', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}
// check stored preference
if(localStorage.getItem('mode') === 'dark') {
    document.body.classList.add('dark-mode')
}

// Add event listener to toggle button 
modeToggle.addEventListner('click', toggleMode)





