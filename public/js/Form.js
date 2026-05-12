import { fetchComments } from "./FetchApi.js";

const STORAGE_KEY = "comments";
const commentsContainer = document.querySelector(".comments-container");
const template = document.getElementById("comment-template");

function showToast(message, type = "error") {
  const toast = document.createElement("div");
  toast.innerText = message;
  const toastContainer = document.getElementById("toast-container");
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function readStored() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function writeStored(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function renderComments() {
  const data = readStored();
  commentsContainer.querySelectorAll(".comment").forEach((n) => n.remove());
  data.forEach((c, index) => {
    const el = createCommentElement(
      c.name,
      c.surname,
      c.email,
      c.commentText,
      index
    );
    commentsContainer.appendChild(el);
  });
}

function createCommentElement(name, surname, email, commentText, index = 0) {
  if (!template) return document.createElement("div");
  const fragment = template.content.cloneNode(true);
  const root = fragment.querySelector(".comment");
  root.dataset.index = String(index);
  root.querySelector(".comment__name").textContent =
    `${name} ${surname}`.trim();

  const emailLink = root.querySelector(".comment__email a");
  emailLink.href = `mailto:${email}`;
  emailLink.textContent = email;

  root.querySelector(".comment__text").textContent = commentText;

  const deleteButton = root.querySelector(".comment__delete-btn");
  deleteButton.addEventListener("click", () => {
    const list = readStored();
    const i = Number(root.dataset.index);
    writeStored(list.filter((_, idx) => idx !== i));
    renderComments();
    showToast("Комментарий удалён", "success");
  });

  const editButton = root.querySelector(".comment__edit-btn");
  editButton.addEventListener("click", () => {
    const current = root.querySelector(".comment__text").textContent || "";
    const next = prompt("Введите новый текст комментария:", current);
    if (next && next.trim().length >= 5) {
      const list = readStored();
      const i = Number(root.dataset.index);
      list[i].commentText = next.trim();
      writeStored(list);
      renderComments();
      showToast("Комментарий изменён", "success");
    } else {
      showToast("Комментарий должен быть не короче 5 символов.", "error");
    }
  });

  return root;
}

const preloader = document.createElement("div");
function createPreloader() {
  preloader.className = "preloader preloader-animation";
  commentsContainer.appendChild(preloader);
}

function removePreloader() {
  if (preloader.parentElement) preloader.remove();
}

document.addEventListener("DOMContentLoaded", () => {
  renderComments();

  const commentForm = document.getElementById("comment-form");
  const clearLocalStorageButton = document.getElementById(
    "clear-local-storage-btn"
  );
  const loadButton = document.getElementById("load-button");

  if (commentForm) {
    commentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("nameC").value.trim();
      const surname = document.getElementById("surname").value.trim();
      const email = document.getElementById("email").value.trim();
      const commentText = document.getElementById("comment").value.trim();

      if (!name || !surname || !email || !commentText) {
        showToast("Пожалуйста, заполните все поля.", "error");
        return;
      }
      if (commentText.length < 5) {
        showToast("Комментарий должен быть не короче 5 символов.", "error");
        return;
      }

      const stored = readStored();
      stored.push({ name, surname, email, commentText });
      writeStored(stored);
      renderComments();
      commentForm.reset();
      showToast("Комментарий успешно добавлен", "success");
    });
  }

  if (clearLocalStorageButton) {
    clearLocalStorageButton.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem(STORAGE_KEY);
      renderComments();
      showToast("Local storage очищен!", "success");
    });
  }

  if (loadButton) {
    loadButton.addEventListener("click", () => {
      fetchComments(
        createPreloader,
        removePreloader,
        readStored,
        writeStored,
        renderComments,
        showToast
      );
    });
  }
});
