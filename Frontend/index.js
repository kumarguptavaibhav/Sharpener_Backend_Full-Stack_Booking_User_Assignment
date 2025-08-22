let isEdit = false;
let id = null;
window.addEventListener("DOMContentLoaded", (event) => {
  event.preventDefault();
  display();
});
async function handleSubmit(event) {
  event.preventDefault();
  console.log("trigger");
  const username = event.target.username.value;
  const name = event.target.name.value;
  const email = event.target.email.value;
  const obj = {
    username: username,
    name: name,
    email: email,
  };
  if (isEdit) {
    const res = await axios.put(`http://localhost:3000/users/${id}`, obj);
    const data = res.data;
    if (data.error) {
      alert("Updation error");
      return;
    }
    display();
  } else {
    const res = await axios.post("http://localhost:3000/users", obj);
    const data = res.data;
    if (data.error) {
      alert("Creation Error");
      return;
    }
    display();
  }
  document.querySelector("form").reset();
}

async function display() {
  const response = await axios.get("http://localhost:3000/users");
  const data = response.data;
  if (data.error) {
    alert("Fetching Error");
    return;
  }
  const ul = document.querySelector("ul");
  ul.textContent = "";
  for (let i = 0; i < data?.data.length; i++) {
    const curr_data = data.data[i];
    console.log(curr_data);
    const li = document.createElement("li");
    li.className = "list-group-item";
    const textNode = document.createTextNode(
      `Username: ${curr_data?.username} - Name: ${curr_data?.name} - Email: ${curr_data?.email}`
    );

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    li.appendChild(textNode);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    ul.appendChild(li);

    deleteButton.addEventListener("click", (event) => {
      event.preventDefault();
      deleteById(curr_data.id, li);
    });

    editButton.addEventListener("click", (event) => {
      event.preventDefault();
      edit(curr_data);
    });
  }
}

function edit(data) {
  document.getElementById("username").value = data.username;
  document.getElementById("name").value = data.name;
  document.getElementById("email").value = data.email;
  isEdit = true;
  id = data.id;
}

async function deleteById(id, li) {
  const result = await axios.delete(`http://localhost:3000/users/${id}`);
  const data = result.data;
  if (data.error) {
    alert("Deletion error");
    return;
  }
  li.remove();
}

module.exports = handleSubmit;
