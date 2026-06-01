const socket = io();

const form = document.getElementById("chat-form");
const messages = document.getElementById("messages");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username =
    document.getElementById("username").value;

  const message =
    document.getElementById("message").value;

  socket.emit("chat-message", {
    username,
    message
  });

  document.getElementById("message").value = "";
});

socket.on("chat-message", (data) => {

  const div = document.createElement("div");

  div.classList.add("message");

  div.innerHTML = `
    <strong>${data.username}</strong>:
    ${data.message}
  `;

  messages.appendChild(div);

  messages.scrollTop = messages.scrollHeight;
});