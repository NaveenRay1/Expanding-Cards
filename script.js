const panels = document.querySelectorAll('.panel');
//for each 
panels.forEach((panel)=>{
    //we will add event listenr
    panel.addEventListener('click',()=>{
        //before that remove all the active class
        removeClass();
        panel.classList.add('active');
    })
})

function removeClass(){
    panels.forEach((panel)=>{
        panel.classList.remove('active');
    })
}