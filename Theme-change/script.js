const themes = document.getElementById('theme');

function White(){
    document.querySelector('.container').style.backgroundColor = 'white';
    
}
function Dark(){
    document.querySelector('.container').style.backgroundColor = 'black'
}

themes.addEventListener('change', function(){
    if(this.value === 'White'){
        White()
    }
    else {
        Dark()
    }
})
