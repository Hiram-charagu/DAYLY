console.log("Dayly loaded successfully");

const DAYLY_SESSION_KEY = "daylySession";
const PARTIAL_FALLBACKS = {
  "header.html": `<header class="topbar">
    <div class="topbar-left">
        <button class="sidebar-toggle" id="sidebarToggle" aria-label="Toggle sidebar" aria-expanded="true">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
        </button>
        <div>
            <h1 class="page-title">Dayly</h1>
            <p class="page-subtitle">Your daily life admin, simplified.</p>
        </div>
    </div>
    <div class="header-actions">
        <a class="pill-link" href="ai-assistant.html">Upgrade to Pro</a>
        <button class="pill-link logout-btn" id="logoutBtn" type="button">Log out</button>
    </div>
</header>`,
  "footer.html": `<footer class="footer">
    <div>
        <strong>Dayly</strong> keeps your life admin in one place.
    </div>
    <div class="footer-links">
        <span>Support</span>
        <span>Privacy</span>
        <span>Terms</span>
    </div>
</footer>`,
  "dashboard.html": `<div class="hero">
    <div class="hero-text">
        <p class="eyebrow">Your day, organized</p>
        <h2>Keep life moving with Dayly.</h2>
        <p class="hero-subtitle">Track bills, appointments, and insights in one calm space built for your daily flow.</p>
        <div class="hero-actions">
            <button class="primary-btn" data-jump="bills">Add a Bill</button>
            <button class="ghost-btn" data-jump="appointments">Add Appointment</button>
        </div>
    </div>
    <div class="hero-card">
        <div class="card-title">Today</div>
        <ul class="card-list" id="todayList">
            <li>Review upcoming tasks</li>
            <li>Plan your next step</li>
            <li>Check overdue items</li>
        </ul>
    </div>
</div>

<div class="section-grid">
    <div class="panel">
        <div class="panel-header">
            <h3>Upcoming Items</h3>
            <span class="panel-meta" id="upcomingCount">0 items</span>
        </div>
        <ul class="list" id="upcomingList"></ul>
    </div>
    <div class="panel">
        <div class="panel-header">
            <h3>Overdue Alerts</h3>
            <span class="panel-meta" id="overdueCount">0 alerts</span>
        </div>
        <ul class="list" id="overdueList"></ul>
    </div>
    <div class="panel">
        <div class="panel-header">
            <h3>Quick Actions</h3>
        </div>
        <div class="quick-actions">
            <button class="primary-btn" data-jump="bills">New Bill</button>
            <button class="primary-btn" data-jump="appointments">New Appointment</button>
            <button class="ghost-btn" data-jump="insights">View Insights</button>
        </div>
    </div>
</div>`,
  "bills.html": `<div class="section-header">
    <div>
        <h2>Bills</h2>
        <p>Track your bills, mark them as paid, and stay ahead of due dates.</p>
    </div>
    <div class="badge" id="billSummary">0 unpaid</div>
</div>
<div class="panel form-panel">
    <h3>Add a Bill</h3>
    <form id="billForm" class="form-grid">
        <label>
            Bill name
            <input type="text" id="billName" placeholder="Electricity" required>
        </label>
        <label>
            Amount
            <input type="number" id="billAmount" placeholder="120" min="0" step="0.01" required>
        </label>
        <label>
            Due date
            <input type="date" id="billDueDate" required>
        </label>
        <label>
            Category
            <select id="billCategory">
                <option value="General" selected>General</option>
                <option value="Utilities">Utilities</option>
                <option value="Housing">Housing</option>
                <option value="Health">Health</option>
                <option value="Transport">Transport</option>
                <option value="Subscription">Subscription</option>
            </select>
        </label>
        <button class="primary-btn" id="billSubmitBtn" type="submit">Save Bill</button>
    </form>
</div>
<div class="panel">
    <div class="panel-header">
        <h3>Bill List</h3>
        <span class="panel-meta">Mark paid, edit, or delete.</span>
    </div>
    <div id="billList" class="stack"></div>
</div>`,
  "appointments.html": `<div class="section-header">
    <div>
        <h2>Appointments</h2>
        <p>Plan appointments, track importance, and close them when done.</p>
    </div>
    <div class="badge" id="appointmentSummary">0 scheduled</div>
</div>
<div class="panel form-panel">
    <h3>Add an Appointment</h3>
    <form id="appointmentForm" class="form-grid">
        <label>
            Title
            <input type="text" id="appointmentTitle" placeholder="Dentist" required>
        </label>
        <label>
            Date & time
            <input type="datetime-local" id="appointmentDate" required>
        </label>
        <label>
            Importance
            <select id="appointmentImportance">
                <option value="low">Low</option>
                <option value="medium" selected>Medium</option>
                <option value="high">High</option>
            </select>
        </label>
        <label>
            Location
            <input type="text" id="appointmentLocation" placeholder="Main clinic or office">
        </label>
        <button class="primary-btn" id="appointmentSubmitBtn" type="submit">Save Appointment</button>
    </form>
</div>
<div class="panel">
    <div class="panel-header">
        <h3>Appointment List</h3>
        <span class="panel-meta">Mark completed, edit, or delete.</span>
    </div>
    <div id="appointmentList" class="stack"></div>
</div>`,
  "insights.html": `<div class="section-header">
    <div>
        <h2>Insights</h2>
        <p>Behavior tracking highlights patterns from how you use Dayly.</p>
    </div>
    <div class="badge">Behavior Tracking</div>
</div>
<div class="section-grid">
    <div class="panel">
        <div class="panel-header">
            <h3>Key Patterns</h3>
            <span class="panel-meta" id="insightSummary">No data yet</span>
        </div>
        <ul class="list" id="insightPatterns"></ul>
    </div>
    <div class="panel">
        <div class="panel-header">
            <h3>Recent Activity</h3>
            <span class="panel-meta">Last 8 actions</span>
        </div>
        <ul class="list" id="insightLog"></ul>
    </div>
</div>`,
  "settings.html": `<div class="section-header">
    <div>
        <h2>Settings</h2>
        <p>Personalize your Dayly experience.</p>
    </div>
</div>
<div class="section-grid">
    <div class="panel">
        <h3>Preferences</h3>
        <div class="form-stack">
            <label class="toggle">
                <input type="checkbox" checked>
                <span>Enable reminders</span>
            </label>
            <label class="toggle">
                <input type="checkbox" checked>
                <span>Show weekly summaries</span>
            </label>
        </div>
    </div>
    <div class="panel">
        <h3>Localization</h3>
        <div class="form-stack">
            <label>
                Currency
                <select>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                </select>
            </label>
            <label>
                Week starts on
                <select>
                    <option>Monday</option>
                    <option>Sunday</option>
                </select>
            </label>
        </div>
    </div>
    <div class="panel">
        <h3>Data</h3>
        <p class="panel-meta">Remove all saved bills, appointments, and recent activity from this device.</p>
        <div class="form-stack">
            <button class="ghost-btn" id="clearDataBtn" type="button">Clear Saved Data</button>
        </div>
    </div>
</div>`
};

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
        if (response.ok) {
          container.innerHTML = await response.text();
          return;
        }
      } catch (error) {
        if (PARTIAL_FALLBACKS[url]) {
          container.innerHTML = PARTIAL_FALLBACKS[url];
          return;
        }
      }

      container.innerHTML = `<div class="panel">Unable to load ${url}.</div>`;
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

  // Preload sample data if none exists
  if (!localStorage.getItem(STORE.bills)) {
    const sampleBills = [
      {
        id: makeId(),
        name: "Electricity Bill",
        amount: 120.50,
        dueDate: "2026-04-15",
        category: "Utilities",
        status: "scheduled",
        createdAt: new Date().toISOString()
      },
      {
        id: makeId(),
        name: "Internet Bill",
        amount: 75.00,
        dueDate: "2026-04-10",
        category: "Utilities",
        status: "paid",
        createdAt: new Date().toISOString()
      },
      {
        id: makeId(),
        name: "Rent",
        amount: 1500.00,
        dueDate: "2026-04-01",
        category: "Housing",
        status: "paid",
        createdAt: new Date().toISOString()
      }
    ];
    saveData(STORE.bills, sampleBills);
  }

  if (!localStorage.getItem(STORE.appointments)) {
    const sampleAppointments = [
      {
        id: makeId(),
        title: "Dentist Checkup",
        dateTime: "2026-04-20T10:00:00",
        importance: "high",
        status: "scheduled",
        createdAt: new Date().toISOString()
      },
      {
        id: makeId(),
        title: "Team Meeting",
        dateTime: "2026-04-18T14:30:00",
        importance: "medium",
        status: "scheduled",
        createdAt: new Date().toISOString()
      },
      {
        id: makeId(),
        title: "Doctor Appointment",
        dateTime: "2026-04-25T09:00:00",
        importance: "high",
        status: "scheduled",
        createdAt: new Date().toISOString()
      }
    ];
    saveData(STORE.appointments, sampleAppointments);
  }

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
    return window.innerWidth <= 900;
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
    const normalizedValue =
      typeof dateValue === "string" && !dateValue.includes("T")
        ? `${dateValue}T00:00:00`
        : dateValue;
    const date = new Date(normalizedValue);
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
      if (isOverdue) item.style.borderLeft = "4px solid var(--error)";

      const info = document.createElement("div");
      info.innerHTML = `
        <strong>${bill.name}</strong>
        <div class="item-meta">
          <span class="category-tag">${bill.category || 'General'}</span> 
          $${Number(bill.amount).toFixed(2)} - Due ${formatDate(bill.dueDate)}
        </div>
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
        const billCategory = document.getElementById("billCategory");
        if (billCategory) billCategory.value = bill.category || "General";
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
    let completedCount = 0;
    let totalCount = appointments.length;
    let dataChanged = false;

    appointmentList.innerHTML = "";

    appointments.forEach(appointment => {
      const dateTime = new Date(appointment.dateTime);
      if (appointment.status === "completed") completedCount++;
      if (appointment.status === "scheduled" && dateTime < now) {
        appointment.status = "missed";
        dataChanged = true;
      }

      const item = document.createElement("div");
      item.className = "item-row";

      const info = document.createElement("div");
      info.innerHTML = `
        <strong>${appointment.title}</strong>
        <div class="item-meta">${formatDateTime(appointment.dateTime)} - ${appointment.importance}</div>
        ${appointment.location ? `<div class="item-location">Location: ${appointment.location}</div>` : ''}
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
        const appointmentLocation = document.getElementById("appointmentLocation");
        if (appointmentLocation) appointmentLocation.value = appointment.location || "";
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

    if (dataChanged) {
      saveData(STORE.appointments, appointments);
    }

    if (appointmentSummary) {
      const rate = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;
      appointmentSummary.textContent = `${rate}% Completion Rate`;
    }
  }

  function renderDashboard() {
    if (!upcomingList || !overdueList) return;
    const bills = loadData(STORE.bills);
    const appointments = loadData(STORE.appointments);
    let dataChanged = false;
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
        dataChanged = true;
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
          li.textContent = `${item.label} - ${formatDate(item.date)}`;
          todayList.appendChild(li);
        });
      }
    }

    if (dataChanged) {
      saveData(STORE.appointments, appointments);
    }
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
    const completedAppts = appointments.filter(appt => appt.status === "completed").length;

    const actionCounts = actions.reduce((acc, action) => {
      acc[action.type] = (acc[action.type] || 0) + 1;
      return acc;
    }, {});

    const mostCommonAction = Object.keys(actionCounts).sort((a, b) => actionCounts[b] - actionCounts[a])[0];

    const totalValue = bills.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);

    const patterns = [
      `Total Financial Commitment: $${totalValue.toFixed(2)}`,
      `Overdue bills: ${overdueBills}`,
      `Reliability: ${appointments.length ? Math.round((completedAppts / appointments.length) * 100) : 100}% tasks completed`,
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
      const category = document.getElementById("billCategory")?.value || "General";
      if (!name || !amount || !dueDate) return;

      const bills = loadData(STORE.bills);
      if (editingBillId) {
        const existing = bills.find(item => item.id === editingBillId);
        if (existing) {
          existing.name = name;
          existing.amount = amount;
          existing.dueDate = dueDate;
          existing.category = category;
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
          category,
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
      const location = document.getElementById("appointmentLocation")?.value || "";
      if (!title || !dateTime) return;

      const appointments = loadData(STORE.appointments);
      if (editingAppointmentId) {
        const existing = appointments.find(item => item.id === editingAppointmentId);
        if (existing) {
          existing.title = title;
          existing.dateTime = dateTime;
          existing.importance = importance;
          existing.location = location;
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
          location,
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

  // Settings Logic
  const clearDataBtn = document.getElementById("clearDataBtn");
  if (clearDataBtn) {
    clearDataBtn.addEventListener("click", () => {
      if (confirm("Are you sure? This will delete all your bills and appointments.")) {
        localStorage.removeItem(STORE.bills);
        localStorage.removeItem(STORE.appointments);
        localStorage.removeItem(STORE.actions);
        renderAll();
      }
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
      const upcomingBills = bills.filter(bill => bill.status !== "paid" && new Date(bill.dueDate) >= getTodayStart()).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      const upcomingAppointments = appointments
        .filter(appt => appt.status === "scheduled")
        .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime))
        .slice(0, 3);

      const reply = document.createElement("div");
      reply.className = "chat-message assistant";
      const response = buildAiReply(message, bills, appointments, overdueBills, upcomingBills, upcomingAppointments);
      console.log("AI Query:", message);
      console.log("AI Response:", response);
      reply.textContent = response;
      aiChatWindow.appendChild(reply);

      aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
      aiChatText.value = "";
    });
  }

  function buildAiReply(message, allBills, allAppointments, overdueBills, upcomingBills, upcomingAppointments) {
    const lower = message.toLowerCase();

    // Handle specific bill queries
    const billNames = allBills.map(b => b.name.toLowerCase());
    const mentionedBill = billNames.find(name => lower.includes(name));
    if (mentionedBill) {
      const bill = allBills.find(b => b.name.toLowerCase() === mentionedBill);
      if (bill) {
        const status = bill.status === "paid" ? "paid" : (new Date(bill.dueDate) < getTodayStart() ? "overdue" : "due soon");
        return `${bill.name} is $${bill.amount}, ${status} on ${formatDate(bill.dueDate)}.`;
      }
    }

    // Handle amount queries
    if (lower.includes("how much") || lower.includes("amount") || lower.includes("cost")) {
      if (lower.includes("total") || lower.includes("all")) {
        const totalUnpaid = upcomingBills.reduce((sum, bill) => sum + parseFloat(bill.amount), 0);
        return `You have $${totalUnpaid.toFixed(2)} in upcoming bills.`;
      }
    }

    // Handle today queries
    if (lower.includes("today")) {
      const today = getTodayStart();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayBills = allBills.filter(bill => bill.status !== "paid" && new Date(bill.dueDate) >= today && new Date(bill.dueDate) < tomorrow);
      const todayAppts = allAppointments.filter(appt => appt.status === "scheduled" && new Date(appt.dateTime) >= today && new Date(appt.dateTime) < tomorrow);

      let response = "";
      if (todayBills.length > 0) {
        response += `Bills due today: ${todayBills.map(b => `${b.name} ($${b.amount})`).join(", ")}. `;
      }
      if (todayAppts.length > 0) {
        response += `Appointments today: ${todayAppts.map(a => `${a.title} at ${new Date(a.dateTime).toLocaleTimeString()}`).join(", ")}.`;
      }
      return response || "Nothing scheduled for today in your Dayly data.";
    }

    // Handle date-based queries
    if (lower.includes("this week") || lower.includes("week")) {
      const weekFromNow = new Date();
      weekFromNow.setDate(weekFromNow.getDate() + 7);
      const thisWeekBills = upcomingBills.filter(bill => new Date(bill.dueDate) <= weekFromNow);
      const thisWeekAppts = allAppointments.filter(appt => appt.status === "scheduled" && new Date(appt.dateTime) <= weekFromNow);
      let response = "";
      if (thisWeekBills.length > 0) {
        response += `Bills due this week: ${thisWeekBills.map(b => `${b.name} ($${b.amount})`).join(", ")}. `;
      }
      if (thisWeekAppts.length > 0) {
        response += `Appointments this week: ${thisWeekAppts.map(a => a.title).join(", ")}.`;
      }
      return response || "Nothing scheduled for this week in your Dayly data.";
    }

    // Handle overdue bills
    if (lower.includes("overdue") || lower.includes("due") || lower.includes("past due")) {
      if (overdueBills.length === 0) {
        return "Great! You have no overdue bills right now.";
      }
      const billList = overdueBills.map(bill => `${bill.name} ($${bill.amount})`).join(", ");
      return `You have ${overdueBills.length} overdue bill(s): ${billList}. Please pay them as soon as possible.`;
    }

    // Handle upcoming bills
    if (lower.includes("upcoming") && lower.includes("bill")) {
      if (upcomingBills.length === 0) {
        return "You have no upcoming bills in your Dayly data.";
      }
      const billList = upcomingBills.slice(0, 3).map(bill => `${bill.name} due ${formatDate(bill.dueDate)} ($${bill.amount})`).join(", ");
      return `Your next upcoming bills: ${billList}.`;
    }

    // Handle appointments
    if (lower.includes("appointment") || lower.includes("schedule") || lower.includes("meeting")) {
      if (upcomingAppointments.length === 0) {
        return "No upcoming appointments found in your Dayly data.";
      }
      const apptList = upcomingAppointments.map(appt => `${appt.title} on ${formatDateTime(appt.dateTime)}`).join(", ");
      return `Your next appointments: ${apptList}.`;
    }

    // Handle bill queries
    if (lower.includes("bill") || lower.includes("payment")) {
      const unpaidBills = allBills.filter(bill => bill.status !== "paid");
      if (unpaidBills.length === 0) {
        return "All your bills are paid! Great job staying on top of your finances.";
      }
      return `You have ${unpaidBills.length} unpaid bill(s). Ask about "overdue bills" or "upcoming bills" for more details.`;
    }

    // Handle general queries
    if (lower.includes("help") || lower.includes("what can you do")) {
      return "I can help you with your bills and appointments from your Dayly data. Try asking about: overdue bills, upcoming bills, appointments, what's due today, this week, specific bill names, or total amounts.";
    }

    // Handle greetings
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      return "Hello! I'm your Dayly AI assistant. I can help you manage your bills and appointments. What would you like to know?";
    }

    // Default response
    return "I'm here to help with your Dayly data. Ask me about your bills (overdue, upcoming, or all), appointments, or say 'help' to see what I can do.";
  }

  renderAll();
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPartials();
  if (!requireSession()) return;
  initApp();
});

