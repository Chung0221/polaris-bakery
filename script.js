// 1. 產品資料（陣列裡面放物件）
const products = [
  { id: "sourdough", name: "Sourdough Loaf", price: "$6 - $10" },
  { id: "whole-grain", name: "Whole Grain Loaf", price: "$6 - $10" },
  { id: "croissant", name: "Butter Croissant", price: "$4 - $6" },
  { id: "cinnamon-roll", name: "Cinnamon Roll", price: "$4 - $6" },
  { id: "layer-cake", name: "Simple Layer Cake", price: "$28 - $45" },
  { id: "fruit-cake", name: "Seasonal Fruit Cake", price: "$28 - $45" }
];

// 儲存清單用的陣列
let savedList = [];

// 2. 存進與讀取 localStorage 的函式
function saveData() {
  localStorage.setItem("polarisSavedList", JSON.stringify(savedList));
}

function loadData() {
  const data = localStorage.getItem("polarisSavedList");
  if (data) {
    savedList = JSON.parse(data);
  }
}

// 3. 更新畫面上的已存清單
function showSavedList() {
  const listEl = document.getElementById("saved-items-list");
  const countEl = document.getElementById("saved-items-count");
  if (!listEl || !countEl) return;

  countEl.textContent = "Saved items (" + savedList.length + "):";
  listEl.innerHTML = "";

  if (savedList.length === 0) {
    listEl.innerHTML = "<li>No items saved yet.</li>";
    return;
  }

  for (let i = 0; i < savedList.length; i++) {
    const item = savedList[i];
    listEl.innerHTML +=
      "<li>" +
      item.name +
      " (" +
      item.price +
      ") <button type='button' onclick='removeItem(\"" +
      item.id +
      "\")'>Remove</button></li>";
  }
}

// 加入或取消收藏
function toggleItem(id) {
  let foundIndex = -1;
  for (let i = 0; i < savedList.length; i++) {
    if (savedList[i].id === id) {
      foundIndex = i;
    }
  }

  if (foundIndex > -1) {
    savedList.splice(foundIndex, 1);
  } else {
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        savedList.push(products[i]);
      }
    }
  }

  saveData();
  showSavedList();
}

function removeItem(id) {
  toggleItem(id);
}

// 篩選商品分類
function filterProducts(category) {
  const sections = document.querySelectorAll("[data-category]");
  for (let i = 0; i < sections.length; i++) {
    const sec = sections[i];
    if (category === "All" || sec.getAttribute("data-category") === category) {
      sec.style.display = "block";
    } else {
      sec.style.display = "none";
    }
  }
}

// 4. 表單驗證與表單資料儲存
function saveFormInfo() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  if (!nameInput || !emailInput) return;

  const userInfo = {
    name: nameInput.value,
    email: emailInput.value
  };
  localStorage.setItem("polarisUserInfo", JSON.stringify(userInfo));
}

function loadFormInfo() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const saved = localStorage.getItem("polarisUserInfo");
  if (!nameInput || !emailInput || !saved) return;

  const userInfo = JSON.parse(saved);
  if (userInfo.name) nameInput.value = userInfo.name;
  if (userInfo.email) emailInput.value = userInfo.email;
}

function showError(inputId, msg) {
  const input = document.getElementById(inputId);
  if (!input) return;

  let err = input.parentElement.querySelector(".err-msg");
  if (!err) {
    err = document.createElement("p");
    err.className = "err-msg";
    err.style.color = "#6B3E26";
    err.style.fontWeight = "bold";
    err.style.margin = "4px 0 0 0";
    input.parentElement.appendChild(err);
  }
  err.textContent = msg;
}

function clearError(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;

  const err = input.parentElement.querySelector(".err-msg");
  if (err) {
    err.textContent = "";
  }
}

function checkForm(event) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const detailsInput = document.getElementById("item-details");
  const statusEl = document.getElementById("form-status");
  if (!nameInput || !emailInput || !detailsInput) return;

  let ok = true;

  if (nameInput.value.trim().length < 2) {
    showError("name", "Please enter your name (at least 2 letters).");
    ok = false;
  } else {
    clearError("name");
  }

  const emailVal = emailInput.value.trim();
  if (!emailVal.includes("@") || !emailVal.includes(".")) {
    showError("email", "Please enter a valid email address.");
    ok = false;
  } else {
    clearError("email");
  }

  if (detailsInput.value.trim().length < 3) {
    showError("item-details", "Please enter your item details.");
    ok = false;
  } else {
    clearError("item-details");
  }

  saveFormInfo();

  if (!ok) {
    event.preventDefault();
    if (statusEl) {
      statusEl.textContent = "Please fix the messages above before sending.";
    }
  } else {
    event.preventDefault();
    if (statusEl) {
      statusEl.textContent = "Form looks good!";
    }
  }
}

// 5. 網頁載入後啟動
window.addEventListener("DOMContentLoaded", function () {
  // 產品頁設定
  if (document.getElementById("saved-items-list")) {
    loadData();
    showSavedList();

    const saveBtns = document.querySelectorAll("[data-product-id]");
    for (let i = 0; i < saveBtns.length; i++) {
      saveBtns[i].addEventListener("click", function () {
        toggleItem(this.getAttribute("data-product-id"));
      });
    }

    const filterBtns = document.querySelectorAll("[data-filter]");
    for (let i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener("click", function () {
        filterProducts(this.getAttribute("data-filter"));
      });
    }
  }

  // 聯絡頁設定
  const form = document.querySelector("form");
  if (form) {
    form.setAttribute("novalidate", "");
    loadFormInfo();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    if (nameInput) nameInput.addEventListener("input", saveFormInfo);
    if (emailInput) emailInput.addEventListener("input", saveFormInfo);

    form.addEventListener("submit", checkForm);
  }
});