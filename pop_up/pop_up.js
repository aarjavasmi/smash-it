document.addEventListener('DOMContentLoaded',()=>{
    const inp=document.getElementById('code');
    inp.focus();
    inp.addEventListener('keydown',(event)=>{
        if(event.key==='Enter'){
            event.preventDefault();
            const text=inp.value;
            chrome.tabs.update({ url : "https://smashkarts.io/"});
        }
    })
})