import { delUser, addUser, editUser, viewUser, searchUser, filterUser } from "./api.js";
const box = document.querySelector('.box');
const addbtn = document.querySelector('.addbtn');
const addmodal = document.querySelector('.addmodal');
const addform = document.querySelector('.addform');
const savebtn = document.querySelector('.savebtn');
const cancelbtn = document.querySelector('.cancelbtn');
const editmodal = document.querySelector('.editmodal');
const editform = document.querySelector('.editform');
const updatebtn = document.querySelector('.updatebtn');
const cancelbtn1 = document.querySelector('.cancelbtn1');
const cancelbtn2 = document.querySelector('.cancelbtn2');
const delicon = document.querySelector('.delicon');
const search = document.querySelector('.search');   
const viewmodal = document.querySelector('.viewmodal');
const viewform = document.querySelector('.viewform');
const filter = document.querySelector('.filter');
filter.onchange = () => {
    filterUser(filter.value);
}
let files = null;
let ids = [];   
let idx = null;

search.oninput = () => {
    searchUser(search.value);
}

cancelbtn1.onclick = () => {
    editmodal.close();
}
cancelbtn2.onclick = () => {
    viewmodal.close();
}
addbtn.onclick = () => {
    addmodal.showModal();
}

cancelbtn.onclick = () => {
    addmodal.close();
}

function editUsers(e) {
    idx = e;
    console.log(e);
    editmodal.showModal();
    editform["editname"].value = e.name;
    editform["editstatus"].value = e.status == "active";
    editform["editnumber"].value = e.number;
    editform["editinfo"].value = e.info;
    editform["editrate"].value = e.rate;
    editform["editdeposit"].value = e.deposit;
    editform["editdescription"].value = e.description;
}
editform.onsubmit = (e) => {
    e.preventDefault();
    let newUs = {
        ...idx,
        name: editform["editname"].value,
        status: editform["editstatus"].value ? "active" : "inactive",
        number: editform["editnumber"].value,
        info: editform["editinfo"].value,
        rate: editform["editrate"].value,
        deposit: editform["editdeposit"].value,
        description: editform["editdescription"].value,
        img: files,
    }
    editUser(idx.id, newUs);
    editmodal.close();
    editform.reset();
}

addform.onsubmit = (e) => {
    e.preventDefault();
    let newUser = {
        img: files,
        name: addform["addname"].value,
        number: addform["addnumber"].value,
        info: addform["addinfo"].value,
        rate: addform["addrate"].value,
        deposit: addform["adddeposit"].value,
        status: addform["addstatus"].value,
        description: addform["adddescription"].value,
    }   
    addUser(newUser);
    addmodal.close();
    addform.reset();
}
function viewUs(e) {
    viewmodal.showModal();
    viewform["viewname"].value = e.name;
    viewform["viewstatus"].value = e.status;
    viewform["viewnumber"].value = e.number;
    viewform["viewinfo"].value = e.info;
    viewform["viewrate"].value = e.rate;
    viewform["viewdeposit"].value = e.deposit;
    viewform["viewdescription"].value = e.description;
    viewform["viewimg"].src = e.img;

    viewUser(e.id);
    editmodal.close();
    editform.reset();
}

export function showUser(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td class="user"><input type="checkbox" class="checkdel">
        <img src="${e.img}">
        <div><p>${e.name}</p>
        <p>${e.number}</p></div></td>
        <td>${e.info}</td>
        <td>${e.rate}</td>
        <td>${e.deposit}</td>
        <td>${e.status}</td>
        <td><button class="delbtn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
  <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
</svg></button>
<button class="editbtn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
</svg></button>
        <button class="viewbtn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle-fill" viewBox="0 0 16 16">
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>
</svg></button></td>`
        const delbtn = tr.querySelector('.delbtn');
        const editbtn = tr.querySelector('.editbtn');
        const viewbtn = tr.querySelector('.viewbtn');
        viewbtn.onclick = () => {
            viewUs(e.id, e);
        }   
        delbtn.onclick = () => {
            delUser(e.id);
        }
        editbtn.onclick = () => {
            editUsers(e);
        }

        const checkdel = tr.querySelector('.checkdel');
        checkdel.onclick = () => {
            if (checkdel.checked) {
                ids.push(e.id);
            } else {
                ids = [...new Set(ids)];
                ids = ids.filter((id) => { return id != e.id });
            }
            delicon.onclick = () => {
                ids.forEach((id) => delUser(id))
            }
        }
        box.append(tr);
    });
}




addform["addimg"].onchange = () => {
    let file = addform["addimg"].files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        files = reader.result;
    };
}
editform["editimg"].onchange = () => {
    let file = editform["editimg"].files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        files = reader.result;
    };
}
