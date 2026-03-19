console.log("Dayly loaded successfully");

const DAYLY_SESSION_KEY = "daylySession";

// ================================
// Partial Loader
// ================================

async function loadPartials() {
  const partials = document.querySelectorAll("[data-partial]");
  if (!partials.length) return;

  await Promise.all(
    Array.from(partials).map(async (container) => {
      const url = container.getAttribute("data-partial");
      if (!url) return;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed to load ${url}`);
        }
        container.innerHTML = await response.text();
      } catch (error) {
        container.innerHTML = `<div class="panel">Unable to load ${url}.</div>`;
      }
    })
  );
}

function isProtectedPage() {
  const file = window.location.pathname.split("/").pop();
  return file === "" || file === "index.html" || file === "ai-assistant.html";
}

function requireSession() {
  if (isProtectedPage() && localStorage.getItem(DAYLY_SESSION_KEY) !== "true") {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

// ================================
// Sidebar + Screen Navigation
// ================================

function initApp() {
  const navItems = document.querySelectorAll(".nav-item[data-screen]");
  const screens = document.querySelectorAll(".screen");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const body = document.body;
  const logoutBtn = document.getElementById("logoutBtn");

  const billForm = document.getElementById("billForm");
  const billList = document.getElementById("billList");
  const billSummary = document.getElementById("billSummary");
  const billSubmitBtn = document.getElementById("billSubmitBtn");
  const appointmentForm = document.getElementById("appointmentForm");
  const appointmentList = document.getElementById("appointmentList");
  const appointmentSummary = document.getElementById("appointmentSummary");
  const appointmentSubmitBtn = document.getElementById("appointmentSubmitBtn");
  const upcomingList = document.getElementById("upcomingList");
  const overdueList = document.getElementById("overdueList");
  const upcomingCount = document.getElementById("upcomingCount");
  const overdueCount = document.getElementById("overdueCount");
  const todayList = document.getElementById("todayList");
  const insightLog = document.getElementById("insightLog");
  const insightPatterns = document.getElementById("insightPatterns");
  const insightSummary = document.getElementById("insightSummary");

  const aiChatForm = document.getElementById("aiChatForm");
  const aiChatText = document.getElementById("aiChatText");
  const aiChatWindow = document.getElementById("aiChat");

  let editingBillId = null;
  let editingAppointmentId = null;

  const STORE = {
    bills: "dayly_bills",
    appointments: "dayly_appointments",
    actions: "dayly_actions"
  };

  function loadData(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch (error) {
      return [];
    }
  }

  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function makeId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }

  function logAction(type, detail) {
    const actions = loadData(STORE.actions);
    actions.unshift({
      id: makeId(),
      type,
      detail,
      timestamp: new Date().toISOString()
    });
    saveData(STORE.actions, actions.slice(0, 50));
  }

  function showScreen(screenId) {
    screens.forEach(screen => screen.classList.remove("active"));
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add("active");
    }
  }

  function isMobile() {
    return window.matchMedia("(max-width: 900px)").matches;
  }

  function updateToggleState(isOpen) {
    if (!sidebarToggle) return;
    sidebarToggle.setAttribute("aria-expanded", String(isOpen));
  }

  function toggleSidebar() {
    if (isMobile()) {
      body.classList.toggle("sidebar-open");
      updateToggleState(body.classList.contains("sidebar-open"));
      return;
    }

    body.classList.toggle("sidebar-collapsed");
    updateToggleState(!body.classList.contains("sidebar-collapsed"));
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", toggleSidebar);
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(DAYLY_SESSION_KEY);
      window.location.href = "login.html";
    });
  }

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");

      const screenToShow = item.getAttribute("data-screen");
      showScreen(screenToShow);

      if (isMobile()) {
        body.classList.remove("sidebar-open");
        updateToggleState(false);
      }
    });
  });

  document.querySelectorAll("[data-jump]").forEach(button => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-jump");
      if (!target) return;
      showScreen(target);
      navItems.forEach(nav => {
        nav.classList.toggle("active", nav.getAttribute("data-screen") === target);
      });
      const focusInput = document.querySelector(`#${target} input, #${target} select`);
      if (focusInput) {
        focusInput.focus();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (!isMobile()) {
      body.classList.remove("sidebar-open");
      updateToggleState(!body.classList.contains("sidebar-collapsed"));
    }
  });

  function formatDate(dateValue) {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function formatDateTime(dateValue) {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }

  function getTodayStart() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  }

  function renderBills() {
    if (!billList) return;
    const bills = loadData(STORE.bills);
    const today = getTodayStart();
    let unpaidCount = 0;

    billList.innerHTML = "";

    bills.forEach(bill => {
      const dueDate = new Date(bill.dueDate);
      const isPaid = bill.status === "paid";
      const isOverdue = !isPaid && dueDate < today;
      if (!isPaid) unpaidCount += 1;

      const item = document.createElement("div");
      item.className = "item-row";

      const info = document.createElement("div");
      info.innerHTML = `
        <strong>${bill.name}</strong>
        <div class="item-meta">$${Number(bill.amount).toFixed(2)} � Due ${formatDate(bill.dueDate)}</div>
      `;

      const actions = document.createElement("div");
      actions.className = "item-actions";

      const statusChip = document.createElement("span");
      statusChip.className = `chip ${isPaid ? "paid" : isOverdue ? "overdue" : "scheduled"}`;
      statusChip.textContent = isPaid ? "Paid" : isOverdue ? "Overdue" : "Scheduled";

      const markPaid = document.createElement("button");
      markPaid.textContent = isPaid ? "Paid" : "Mark Paid";
      markPaid.disabled = isPaid;
      markPaid.addEventListener("click", () => {
        bill.status = "paid";
        saveData(STORE.bills, bills);
        logAction("bill_paid", bill.name);
        renderAll();
      });

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        editingBillId = bill.id;
        document.getElementById("billName").value = bill.name;
        document.getElementById("billAmount").value = bill.amount;
        document.getElementById("billDueDate").value = bill.dueDate;
        if (billSubmitBtn) billSubmitBtn.textContent = "Update Bill";
        showScreen("bills");
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        const nextBills = bills.filter(item => item.id !== bill.id);
        saveData(STORE.bills, nextBills);
        logAction("bill_deleted", bill.name);
        if (editingBillId === bill.id) {
          editingBillId = null;
          if (billForm) billForm.reset();
          if (billSubmitBtn) billSubmitBtn.textContent = "Save Bill";
        }
        renderAll();
      });

      actions.append(statusChip, markPaid, editBtn, deleteBtn);
      item.append(info, actions);
      billList.appendChild(item);
    });

    if (billSummary) {
      billSummary.textContent = `${unpaidCount} unpaid`;
    }
  }

  function renderAppointments() {
    if (!appointmentList) return;
    const appointments = loadData(STORE.appointments);
    const now = new Date();
    let scheduledCount = 0;

    appointmentList.innerHTML = "";

    appointments.forEach(appointment => {
      const dateTime = new Date(appointment.dateTime);
      if (appointment.status === "scheduled" && dateTime < now) {
        appointment.status = "missed";
      }
      if (appointment.status === "scheduled") {
        scheduledCount += 1;
      }

      const item = document.createElement("div");
      item.className = "item-row";

      const info = document.createElement("div");
      info.innerHTML = `
        <strong>${appointment.title}</strong>
        <div class="item-meta">${formatDateTime(appointment.dateTime)} � ${appointment.importance} importance</div>
      `;

      const actions = document.createElement("div");
      actions.className = "item-actions";

      const statusChip = document.createElement("span");
      statusChip.className = `chip ${appointment.status}`;
      statusChip.textContent = appointment.status;

      const markCompleted = document.createElement("button");
      markCompleted.textContent = "Completed";
      markCompleted.disabled = appointment.status === "completed";
      markCompleted.addEventListener("click", () => {
        appointment.status = "completed";
        saveData(STORE.appointments, appointments);
        logAction("appointment_completed", appointment.title);
        renderAll();
      });

      const markMissed = document.createElement("button");
      markMissed.textContent = "Missed";
      markMissed.disabled = appointment.status === "missed";
      markMissed.addEventListener("click", () => {
        appointment.status = "missed";
        saveData(STORE.appointments, appointments);
        logAction("appointment_missed", appointment.title);
        renderAll();
      });

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        editingAppointmentId = appointment.id;
        document.getElementById("appointmentTitle").value = appointment.title;
        document.getElementById("appointmentDate").value = appointment.dateTime;
        document.getElementById("appointmentImportance").value = appointment.importance;
        if (appointmentSubmitBtn) appointmentSubmitBtn.textContent = "Update Appointment";
        showScreen("appointments");
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        const nextAppointments = appointments.filter(item => item.id !== appointment.id);
        saveData(STORE.appointments, nextAppointments);
        logAction("appointment_deleted", appointment.title);
        if (editingAppointmentId === appointment.id) {
          editingAppointmentId = null;
          if (appointmentForm) appointmentForm.reset();
          if (appointmentSubmitBtn) appointmentSubmitBtn.textContent = "Save Appointment";
        }
        renderAll();
      });

      actions.append(statusChip, markCompleted, markMissed, editBtn, deleteBtn);
      item.append(info, actions);
      appointmentList.appendChild(item);
    });

    saveData(STORE.appointments, appointments);

    if (appointmentSummary) {
      appointmentSummary.textContent = `${scheduledCount} scheduled`;
    }
  }

  function renderDashboard() {
    if (!upcomingList || !overdueList) return;
    const bills = loadData(STORE.bills);
    const appointments = loadData(STORE.appointments);
    const today = getTodayStart();
    const now = new Date();
    const upcomingWindow = new Date();
    upcomingWindow.setDate(upcomingWindow.getDate() + 7);

    const upcomingItems = [];
    const overdueItems = [];

    bills.forEach(bill => {
      const dueDate = new Date(bill.dueDate);
      const isPaid = bill.status === "paid";
      if (!isPaid && dueDate < today) {
        overdueItems.push({ label: `${bill.name} bill`, date: bill.dueDate, type: "Bill" });
      } else if (!isPaid && dueDate >= today && dueDate <= upcomingWindow) {
        upcomingItems.push({ label: `${bill.name} bill`, date: bill.dueDate, type: "Bill" });
      }
    });

    appointments.forEach(appointment => {
      const dateTime = new Date(appointment.dateTime);
      if (appointment.status === "scheduled" && dateTime < now) {
        appointment.status = "missed";
      }
      if (appointment.status === "missed") {
        overdueItems.push({ label: appointment.title, date: appointment.dateTime, type: "Appointment" });
      } else if (appointment.status === "scheduled" && dateTime <= upcomingWindow) {
        upcomingItems.push({ label: appointment.title, date: appointment.dateTime, type: "Appointment" });
      }
    });

    upcomingItems.sort((a, b) => new Date(a.date) - new Date(b.date));
    overdueItems.sort((a, b) => new Date(a.date) - new Date(b.date));

    upcomingList.innerHTML = "";
    overdueList.innerHTML = "";

    if (upcomingItems.length === 0) {
      upcomingList.innerHTML = "<li>Nothing coming up in the next 7 days.</li>";
    } else {
      upcomingItems.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.label}</span><span>${formatDateTime(item.date)}</span>`;
        upcomingList.appendChild(li);
      });
    }

    if (overdueItems.length === 0) {
      overdueList.innerHTML = "<li>No overdue items right now.</li>";
    } else {
      overdueItems.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.label}</span><span>${formatDateTime(item.date)}</span>`;
        overdueList.appendChild(li);
      });
    }

    if (upcomingCount) {
      upcomingCount.textContent = `${upcomingItems.length} items`;
    }

    if (overdueCount) {
      overdueCount.textContent = `${overdueItems.length} alerts`;
    }

    if (todayList) {
      todayList.innerHTML = "";
      const todayItems = [...upcomingItems, ...overdueItems].slice(0, 3);
      if (todayItems.length === 0) {
        todayList.innerHTML = "<li>All clear. Add a bill or appointment.</li>";
      } else {
        todayItems.forEach(item => {
          const li = document.createElement("li");
          li.textContent = `${item.label} � ${formatDate(item.date)}`;
          todayList.appendChild(li);
        });
      }
    }

    saveData(STORE.appointments, appointments);
  }

  function renderInsights() {
    if (!insightLog || !insightPatterns) return;
    const actions = loadData(STORE.actions);
    const bills = loadData(STORE.bills);
    const appointments = loadData(STORE.appointments);

    insightLog.innerHTML = "";
    insightPatterns.innerHTML = "";

    actions.slice(0, 8).forEach(action => {
      const li = document.createElement("li");
      const time = formatDateTime(action.timestamp);
      li.textContent = `${action.type.replace("_", " ")} � ${action.detail || ""} ${time}`;
      insightLog.appendChild(li);
    });

    if (actions.length === 0) {
      insightLog.innerHTML = "<li>No actions logged yet.</li>";
    }

    const unpaidBills = bills.filter(bill => bill.status !== "paid").length;
    const overdueBills = bills.filter(bill => bill.status !== "paid" && new Date(bill.dueDate) < getTodayStart()).length;
    const missedAppointments = appointments.filter(appt => appt.status === "missed").length;

    const actionCounts = actions.reduce((acc, action) => {
      acc[action.type] = (acc[action.type] || 0) + 1;
      return acc;
    }, {});

    const mostCommonAction = Object.keys(actionCounts).sort((a, b) => actionCounts[b] - actionCounts[a])[0];

    const patterns = [
      `Unpaid bills: ${unpaidBills}`,
      `Overdue bills: ${overdueBills}`,
      `Missed appointments: ${missedAppointments}`,
      mostCommonAction ? `Most frequent action: ${mostCommonAction.replace("_", " ")}` : "No dominant action yet"
    ];

    patterns.forEach(pattern => {
      const li = document.createElement("li");
      li.textContent = pattern;
      insightPatterns.appendChild(li);
    });

    if (insightSummary) {
      insightSummary.textContent = actions.length ? `${actions.length} actions logged` : "No data yet";
    }
  }

  function renderAll() {
    renderBills();
    renderAppointments();
    renderDashboard();
    renderInsights();
  }

  if (billForm) {
    billForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("billName").value.trim();
      const amount = document.getElementById("billAmount").value;
      const dueDate = document.getElementById("billDueDate").value;
      if (!name || !amount || !dueDate) return;

      const bills = loadData(STORE.bills);
      if (editingBillId) {
        const existing = bills.find(item => item.id === editingBillId);
        if (existing) {
          existing.name = name;
          existing.amount = amount;
          existing.dueDate = dueDate;
          logAction("bill_updated", name);
        }
        editingBillId = null;
        if (billSubmitBtn) billSubmitBtn.textContent = "Save Bill";
      } else {
        bills.unshift({
          id: makeId(),
          name,
          amount,
          dueDate,
          status: "scheduled",
          createdAt: new Date().toISOString()
        });
        logAction("bill_added", name);
      }

      saveData(STORE.bills, bills);
      billForm.reset();
      renderAll();
    });
  }

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", event => {
      event.preventDefault();
      const title = document.getElementById("appointmentTitle").value.trim();
      const dateTime = document.getElementById("appointmentDate").value;
      const importance = document.getElementById("appointmentImportance").value;
      if (!title || !dateTime) return;

      const appointments = loadData(STORE.appointments);
      if (editingAppointmentId) {
        const existing = appointments.find(item => item.id === editingAppointmentId);
        if (existing) {
          existing.title = title;
          existing.dateTime = dateTime;
          existing.importance = importance;
          logAction("appointment_updated", title);
        }
        editingAppointmentId = null;
        if (appointmentSubmitBtn) appointmentSubmitBtn.textContent = "Save Appointment";
      } else {
        appointments.unshift({
          id: makeId(),
          title,
          dateTime,
          importance,
          status: "scheduled",
          createdAt: new Date().toISOString()
        });
        logAction("appointment_added", title);
      }

      saveData(STORE.appointments, appointments);
      appointmentForm.reset();
      renderAll();
    });
  }

  if (aiChatForm && aiChatText && aiChatWindow) {
    aiChatForm.addEventListener("submit", event => {
      event.preventDefault();
      const message = aiChatText.value.trim();
      if (!message) return;

      const userBubble = document.createElement("div");
      userBubble.className = "chat-message user";
      userBubble.textContent = message;
      aiChatWindow.appendChild(userBubble);

      const bills = loadData(STORE.bills);
      const appointments = loadData(STORE.appointments);
      const overdueBills = bills.filter(bill => bill.status !== "paid" && new Date(bill.dueDate) < getTodayStart());
      const upcomingAppointments = appointments
        .filter(appt => appt.status === "scheduled")
        .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime))
        .slice(0, 3);

      const reply = document.createElement("div");
      reply.className = "chat-message assistant";
      reply.textContent = buildAiReply(message, overdueBills, upcomingAppointments);
      aiChatWindow.appendChild(reply);

      aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
      aiChatText.value = "";
    });
  }

  function buildAiReply(message, overdueBills, upcomingAppointments) {
    const lower = message.toLowerCase();
    if (lower.includes("overdue")) {
      if (overdueBills.length === 0) {
        return "You have no overdue bills right now.";
      }
      return `Overdue bills: ${overdueBills.map(bill => bill.name).join(", ")}.`;
    }
    if (lower.includes("appointment") || lower.includes("schedule")) {
      if (upcomingAppointments.length === 0) {
        return "No upcoming appointments found in your Dayly data.";
      }
      return `Your next appointments: ${upcomingAppointments.map(appt => appt.title).join(", ")}.`;
    }
    return "I can help with overdue bills and upcoming appointments based on your Dayly data. Ask about overdue bills or next appointments.";
  }

  renderAll();
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPartials();
  if (!requireSession()) return;
  initApp();
});
