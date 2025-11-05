import { showUser } from "./dom.js";

const url = "http://localhost:3000/users";

export async function getUser() {
    try {
        const { data } = await axios.get(url);
        showUser(data);
    } catch (error) {
        console.log(error);
    }
}

async function delUser(id) {
    try {
        await axios.delete(`${url}/${id}`);
        getUser();
    } catch (error) {
        console.log(error);
    }
}

async function editUser(id, data) {
    try {
        await axios.put(`${url}/${id}`, data);
        getUser();
    } catch (error) {
        console.log(error);
    }
}

async function addUser(data) {
    try {
        await axios.post(url, data);
        getUser();
    } catch (error) {
        console.log(error);
    }
}

async function viewUser(id) {
    try {
        await axios.put(`${url}/${id}`);
        getUser();
    } catch (error) {
        console.log(error);
    }
}

async function searchUser(name) {
    try {
        const { data } = await axios.get(`${url}?name=${name}`);
        showUser(data);
    } catch (error) {
        console.log(error);
    }
}
async function filterUser(status) {
    if (status == "all") {
        getUser();
        return;
    }
    try {
        const { data } = await axios.get(`${url}?status=${status}`);
        showUser(data);
    } catch (error) {
        console.log(error);
    }
}
export { delUser, addUser, editUser, viewUser, searchUser, filterUser };
