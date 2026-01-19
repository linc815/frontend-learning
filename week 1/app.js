const input = document.getElementById("logInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("logList");

const STORAGE_KEY = "week1_logs";

function loadLogs() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

function render(logs) {
  list.innerHTML = "";
  logs.forEach((text, idx) => {
    const li = document.createElement("li");
    li.className = "log-item";

    const span = document.createElement("span");
    span.textContent = text;

    const del = document.createElement("button");
    del.className = "del-btn";
    del.textContent = "删除";
    del.addEventListener("click", () => {
      logs.splice(idx, 1);
      saveLogs(logs);
      render(logs);
    });

    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });
}

let logs = loadLogs();
render(logs);

function addLog() {
  const text = input.value.trim();
  if (!text) return;

  logs.unshift(text);
  saveLogs(logs);
  render(logs);

  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addLog);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addLog();
});