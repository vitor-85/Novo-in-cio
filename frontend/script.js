const API = "http://localhost:3001";

function goRegister() {
  window.location.href = "register.html";
}

// 🔐 LOGIN
function login() {
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  fetch(API + "/sessions", { 
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Login inválido");
    }
    return res.json();
  })
  .then(data => {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  })
  .catch(err => {
    console.error(err);
    alert("Erro no login!");
  });
}

// 📝 REGISTER
function register() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const message = document.getElementById("message");

  message.innerText = "Carregando...";
  message.className = "";

  fetch(API + "/users", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  })
  .then(res => {
    return res.json().then(data => {
      if (!res.ok) {
        throw new Error(data.error);
      }
      return data;
    });
  })
  .then(data => {
    message.innerText = "Usuário criado com sucesso!";
    message.className = "success";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  })
  .catch(err => {
    console.error(err);
    message.innerText = err.message; // 🔥 mostra erro real
    message.className = "error";
  });
}
// 📋 GET TASKS
function getTasks() {
  const list = document.getElementById("list");

  fetch(API + "/tasks", {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token")
    }
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Erro ao buscar tarefas");
    }
    return res.json();
  })
  .then(data => {
    list.innerHTML = "";

    data.forEach(task => {
      list.innerHTML += `
        <li>
          ${task.title}
          <button onclick="deleteTask('${task.id}')">X</button>
        </li>
      `;
    });
  })
  .catch(err => {
    console.error(err);
  });
}

// ➕ CREATE TASK
function createTask() {
  const task = document.getElementById("task");

  fetch(API + "/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({ title: task.value })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Erro ao criar tarefa");
    }
    return res.json();
  })
  .then(() => {
    task.value = ""; // limpa input
    getTasks();
  })
  .catch(err => {
    console.error(err);
    alert("Erro ao criar tarefa");
  });
}

// ❌ DELETE TASK
function deleteTask(id) {
  fetch(API + "/tasks/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token")
    }
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Erro ao deletar tarefa");
    }
    getTasks();
  })
  .catch(err => {
    console.error(err);
  });
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// 🔒 PROTEÇÃO DASHBOARD
if (window.location.pathname.includes("dashboard")) {
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
  } else {
    getTasks();
  }
}