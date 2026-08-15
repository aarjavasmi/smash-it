document.addEventListener('DOMContentLoaded',()=>{
    const inp=document.getElementById('code');
    const ffa=document.getElementById('ffa');
    const team=document.getElementById('team');
    inp.focus();
    ffa.addEventListener('click',(event)=>{
        const text=inp.value;
        const s="https://smashkarts.io/link/?mode=67111432&wpns=159212&room=in"+text+"&arena=thesandbox&mdfrs=0";
        chrome.tabs.update({ url : s});
    })
    team.addEventListener('click',(event)=>{
        const text=inp.value;
        const s="https://smashkarts.io/link/?mode=67111434&wpns=159212&room=in"+text+"&arena=thebattlebox&mdfrs=0";
        chrome.tabs.update({ url : s});
    })
})
