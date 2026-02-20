const btnEl = document.getElementById("btn");
const emojiNameEl = document.getElementById("emoji-name");

const emoji = [];

async function getEmoji(){
    let response = await fetch("https://emoji-api.com/emojis?access_key=b55c9705098560c6bc99d5d7660c1537b1d7344c");

    data = await response.json();

    console.log(data);
}

getEmoji();

btnEl.addEventListener("click", ()=>{

});