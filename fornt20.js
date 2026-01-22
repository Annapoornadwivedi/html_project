async function fetchUsers() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();

    let list = document.getElementById("userList");

    users.forEach(user => {
      let li = document.createElement("li");
      li.textContent = user.name + " - " + user.email;
      list.appendChild(li);
    });

  } catch (error) {
    console.log("Error:", error);
  }
}

fetchUsers();
