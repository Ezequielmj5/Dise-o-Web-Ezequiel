let inputColor = document.getElementById('color')
let titlePreview = document.getElementById('title')

function changeColor() {
    if(inputColor.value != "") {
    titlePreview.style.color = inputColor.value
    } else {
        titlePreview.innerText = 'Pero estah bobo o k'
    }
}