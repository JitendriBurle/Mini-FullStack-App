import {url} from '../js/metadata.js';
const nameInput=document.getElementById('name');
const addBtn=document.getElementById('addbtn');
const list=document.getElementById("contactList");

addBtn.onclick=function(){
    const name=nameInput.value;
    fetch(`${url}.json`,
        {method:'POST',
            body:JSON.stringify({name})
        }
    ).then(()=>{nameInput.value='';
    loadData();
    });
};

function loadData(){
    fetch(`${url}.json`)
    .then(res=>res.json())
    .then(data=>{
        contactList.innerHTML='';
        for(const key in data){
            contactList.innerHTML+=`<li>${data[key].name}</li>`
        }
    });
}

loadData()