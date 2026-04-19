/* ============================================
   SAP FIORI P2P APP — MAIN APPLICATION
   Navigation, Routing & All Views
   ============================================ */

// --- State ---
let currentPage = 'dashboard';
let chartInstances = {};

// --- DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initModal();
    initMenuToggle();
    renderPage('dashboard');
});

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            navigateTo(page);
        });
    });
}

function navigateTo(page) {
    currentPage = page;
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (activeNav) activeNav.classList.add('active');
    // Close mobile nav
    document.getElementById('sideNav').classList.remove('open');
    // Render
    renderPage(page);
}

function renderPage(page) {
    // Destroy existing charts
    Object.values(chartInstances).forEach(c => c.destroy());
    chartInstances = {};

    const content = document.getElementById('contentArea');
    switch(page) {
        case 'dashboard': content.innerHTML = renderDashboard(); initDashboardCharts(); break;
        case 'requisitions': content.innerHTML = renderRequisitions(); break;
        case 'purchaseorders': content.innerHTML = renderPurchaseOrders(); break;
        case 'goodsreceipt': content.innerHTML = renderGoodsReceipt(); break;
        case 'invoices': content.innerHTML = renderInvoices(); break;
        case 'reports': content.innerHTML = renderReports(); initReportCharts(); break;
        case 'settings': content.innerHTML = renderSettings(); break;
        default: content.innerHTML = renderDashboard(); initDashboardCharts();
    }
    // Scroll to top
    content.scrollTop = 0;
}

// --- Menu Toggle ---
function initMenuToggle() {
    document.getElementById('menuToggle').addEventListener('click', () => {
        const nav = document.getElementById('sideNav');
        if (window.innerWidth <= 768) {
            nav.classList.toggle('open');
        } else {
            nav.classList.toggle('collapsed');
        }
    });
}

// --- Modal ---
function initModal() {
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modalOverlay')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(title, bodyHTML) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// --- Toast ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fa-solid ${icons[type]} toast-icon"></i>
        <span class="toast-text">${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(60px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ============================================
// DASHBOARD VIEW
// ============================================
function renderDashboard() {
    const d = MOCK_DATA;
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-gauge-high" style="color:var(--sap-blue);margin-right:8px;"></i>Procurement Dashboard</h2>
            <p>Overview of KIIT University computer lab procurement activities</p>
        </div>

        <!-- P2P Process Flow -->
        <div class="process-flow-card">
            <div class="process-flow-horizontal">
                <div class="pf-step done">
                    <div class="pf-step-icon"><i class="fa-solid fa-file-lines"></i></div>
                    <span class="pf-step-label">Requisition</span>
                </div>
                <div class="pf-connector done"></div>
                <div class="pf-step done">
                    <div class="pf-step-icon"><i class="fa-solid fa-cart-shopping"></i></div>
                    <span class="pf-step-label">Purchase Order</span>
                </div>
                <div class="pf-connector done"></div>
                <div class="pf-step active">
                    <div class="pf-step-icon"><i class="fa-solid fa-truck-ramp-box"></i></div>
                    <span class="pf-step-label">Goods Receipt</span>
                </div>
                <div class="pf-connector"></div>
                <div class="pf-step">
                    <div class="pf-step-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
                    <span class="pf-step-label">Invoice & Pay</span>
                </div>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="kpi-grid">
            <div class="kpi-card blue" onclick="navigateTo('requisitions')">
                <div class="kpi-icon"><i class="fa-solid fa-file-lines"></i></div>
                <div class="kpi-label">Total Requisitions</div>
                <div class="kpi-value">${d.kpis.totalRequisitions}</div>
                <div class="kpi-sub"><span class="trend-up"><i class="fa-solid fa-arrow-up"></i></span> ${d.kpis.approvedRequisitions} approved</div>
            </div>
            <div class="kpi-card green" onclick="navigateTo('purchaseorders')">
                <div class="kpi-icon"><i class="fa-solid fa-cart-shopping"></i></div>
                <div class="kpi-label">Active Purchase Orders</div>
                <div class="kpi-value">${d.kpis.activePOs}</div>
                <div class="kpi-sub"><i class="fa-solid fa-truck" style="color:var(--critical);"></i> ${d.kpis.pendingDeliveries} pending delivery</div>
            </div>
            <div class="kpi-card purple" onclick="navigateTo('invoices')">
                <div class="kpi-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div>
                <div class="kpi-label">Total Spend (incl. GST)</div>
                <div class="kpi-value">${formatCurrency(d.kpis.totalSpend)}</div>
                <div class="kpi-sub">FY 2025-26</div>
            </div>
            <div class="kpi-card orange" onclick="navigateTo('invoices')">
                <div class="kpi-icon"><i class="fa-solid fa-clock"></i></div>
                <div class="kpi-label">Pending Payments</div>
                <div class="kpi-value">${formatCurrency(d.kpis.pendingPayments)}</div>
                <div class="kpi-sub"><span class="trend-down"><i class="fa-solid fa-exclamation-triangle"></i></span> 2 invoices due</div>
            </div>
        </div>

        <!-- Charts -->
        <div class="charts-grid">
            <div class="chart-card">
                <h3><i class="fa-solid fa-chart-bar"></i> Spending by Category</h3>
                <div class="chart-wrapper">
                    <canvas id="spendingChart"></canvas>
                </div>
            </div>
            <div class="chart-card">
                <h3><i class="fa-solid fa-chart-pie"></i> Order Status</h3>
                <div class="chart-wrapper">
                    <canvas id="statusChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="activity-card">
            <h3><i class="fa-solid fa-clock-rotate-left"></i> Recent Activity</h3>
            ${d.activities.map(a => `
                <div class="activity-item">
                    <div class="activity-icon ${a.type}"><i class="${a.icon}"></i></div>
                    <div>
                        <div class="activity-text">${a.text}</div>
                        <div class="activity-time">${a.time}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function initDashboardCharts() {
    // Spending by Category
    const ctx1 = document.getElementById('spendingChart');
    if (ctx1) {
        chartInstances.spending = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: ['Computers', 'Printers', 'Peripherals', 'Networking', 'UPS'],
                datasets: [{
                    label: 'Amount (₹ Lakhs)',
                    data: [507.4, 16.8, 16.5, 4.4, 14.0],
                    backgroundColor: [
                        'rgba(10, 110, 209, 0.85)',
                        'rgba(16, 126, 62, 0.85)',
                        'rgba(233, 115, 12, 0.85)',
                        'rgba(123, 72, 165, 0.85)',
                        'rgba(187, 0, 0, 0.7)'
                    ],
                    borderRadius: 6,
                    borderSkipped: false,
                    maxBarThickness: 48
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => `₹${ctx.raw} Lakhs`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { callback: v => `₹${v}L` }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Order Status Donut
    const ctx2 = document.getElementById('statusChart');
    if (ctx2) {
        chartInstances.status = new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Delivered', 'In Transit', 'Confirmed', 'Pending'],
                datasets: [{
                    data: [2, 1, 1, 1],
                    backgroundColor: [
                        '#107E3E',
                        '#E9730C',
                        '#0A6ED1',
                        '#A8A8A8'
                    ],
                    borderWidth: 0,
                    spacing: 3,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 16,
                            usePointStyle: true,
                            pointStyleWidth: 10,
                            font: { size: 12, family: 'Inter' }
                        }
                    }
                }
            }
        });
    }
}

// ============================================
// PURCHASE REQUISITIONS VIEW
// ============================================
function renderRequisitions() {
    const reqs = MOCK_DATA.requisitions;
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-file-lines" style="color:var(--sap-blue);margin-right:8px;"></i>Purchase Requisitions</h2>
            <p>Manage material purchase requests from departments</p>
        </div>

        <div style="margin-bottom:var(--space-md); display:flex; gap:var(--space-sm);">
            <button class="btn btn-primary" onclick="showCreateRequisitionForm()"><i class="fa-solid fa-plus"></i> Create Requisition</button>
            <button class="btn btn-ghost"><i class="fa-solid fa-download"></i> Export</button>
        </div>

        <div class="table-card">
            <div class="table-toolbar">
                <h3>Requisitions <span class="count-badge">${reqs.length}</span></h3>
                <div class="table-toolbar-actions">
                    <input type="text" class="filter-input" placeholder="Search by ID or title..." onkeyup="filterRequisitions(this.value)" id="reqSearchInput">
                </div>
            </div>
            <div class="filter-bar">
                <label>Status:</label>
                <select class="filter-select" onchange="filterReqByStatus(this.value)" id="reqStatusFilter">
                    <option value="All">All</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                </select>
                <label>Priority:</label>
                <select class="filter-select" onchange="filterReqByPriority(this.value)" id="reqPriorityFilter">
                    <option value="All">All</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
            </div>
            <div style="overflow-x:auto;">
                <table class="data-table" id="reqTable">
                    <thead>
                        <tr>
                            <th>PR Number</th>
                            <th>Title</th>
                            <th>Department</th>
                            <th>Qty</th>
                            <th>Est. Total</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${reqs.map(r => `
                            <tr onclick="showRequisitionDetail('${r.id}')" data-status="${r.status}" data-priority="${r.priority}" class="req-row">
                                <td><strong style="color:var(--sap-blue)">${r.id}</strong></td>
                                <td>${r.title}</td>
                                <td>${r.department}</td>
                                <td>${r.quantity.toLocaleString()}</td>
                                <td><strong>${formatCurrency(r.estimatedTotal)}</strong></td>
                                <td><span class="status-badge ${r.priority === 'High' ? 'in-progress' : r.priority === 'Medium' ? 'pending' : 'confirmed'}">${r.priority}</span></td>
                                <td><span class="status-badge ${getStatusClass(r.status)}">${r.status}</span></td>
                                <td>${r.date}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showRequisitionDetail(id) {
    const r = MOCK_DATA.requisitions.find(x => x.id === id);
    if (!r) return;
    openModal(`Purchase Requisition — ${r.id}`, `
        <div class="detail-section">
            <div class="detail-section-title">General Information</div>
            <div class="detail-grid">
                <div class="detail-field"><label>PR Number</label><span>${r.id}</span></div>
                <div class="detail-field"><label>Status</label><span class="status-badge ${getStatusClass(r.status)}">${r.status}</span></div>
                <div class="detail-field"><label>Title</label><span>${r.title}</span></div>
                <div class="detail-field"><label>Priority</label><span>${r.priority}</span></div>
                <div class="detail-field"><label>Requested By</label><span>${r.requestedBy}</span></div>
                <div class="detail-field"><label>Department</label><span>${r.department}</span></div>
                <div class="detail-field"><label>Date</label><span>${r.date}</span></div>
                <div class="detail-field"><label>Delivery Location</label><span>${r.deliveryLocation}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Item Details</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Material</label><span>${r.materialName}</span></div>
                <div class="detail-field"><label>Quantity</label><span>${r.quantity.toLocaleString()} units</span></div>
                <div class="detail-field"><label>Unit Price (Est.)</label><span>${formatCurrencyFull(r.unitPrice)}</span></div>
                <div class="detail-field"><label>Total (Est.)</label><span class="amount">${formatCurrencyFull(r.estimatedTotal)}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Approval</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Approved By</label><span>${r.approvedBy}</span></div>
                <div class="detail-field"><label>Approval Date</label><span>${r.approvedDate}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Notes</div>
            <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.6;">${r.notes}</p>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Process Timeline</div>
            <div class="detail-timeline">
                <div class="timeline-item completed">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">Requisition Created</div>
                    <div class="timeline-date">${r.date}</div>
                </div>
                <div class="timeline-item ${r.status === 'Approved' || r.status === 'Rejected' ? 'completed' : 'active'}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">${r.status === 'Rejected' ? 'Requisition Rejected' : r.status === 'Approved' ? 'Requisition Approved' : 'Awaiting Approval'}</div>
                    <div class="timeline-date">${r.approvedDate !== '-' ? r.approvedDate : 'Pending'}</div>
                </div>
                ${r.status === 'Approved' ? `
                    <div class="timeline-item completed">
                        <div class="timeline-dot"></div>
                        <div class="timeline-text">Sent to Procurement</div>
                        <div class="timeline-date">${r.approvedDate}</div>
                    </div>
                ` : ''}
            </div>
        </div>
    `);
}

function showCreateRequisitionForm() {
    const content = document.getElementById('contentArea');
    content.innerHTML = `
        <div class="page-header">
            <h2><i class="fa-solid fa-plus" style="color:var(--sap-blue);margin-right:8px;"></i>Create Purchase Requisition</h2>
            <p>Submit a new material purchase request</p>
        </div>
        <div class="form-card">
            <h3><i class="fa-solid fa-file-circle-plus"></i> New Requisition</h3>
            <div class="form-row">
                <div class="form-group">
                    <label>PR Number</label>
                    <input type="text" value="PR-2026-007" readonly style="background:#f5f6f7;">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" value="2026-04-19">
                </div>
            </div>
            <div class="form-group">
                <label>Title <span class="required">*</span></label>
                <input type="text" placeholder="e.g., Desktop PCs for Computer Lab Block-5" id="newReqTitle">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Requested By <span class="required">*</span></label>
                    <input type="text" placeholder="e.g., Dr. Anand Sharma" id="newReqBy">
                </div>
                <div class="form-group">
                    <label>Department <span class="required">*</span></label>
                    <select id="newReqDept">
                        <option>School of Computer Engineering</option>
                        <option>School of Electronics</option>
                        <option>IT Infrastructure</option>
                        <option>Electrical Maintenance</option>
                        <option>Admin Office</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Material <span class="required">*</span></label>
                <select id="newReqMaterial">
                    ${MOCK_DATA.materials.map(m => `<option value="${m.id}">${m.name} — ${formatCurrencyFull(m.price)}/${m.unit}</option>`).join('')}
                </select>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Quantity <span class="required">*</span></label>
                    <input type="number" placeholder="Enter quantity" min="1" id="newReqQty">
                </div>
                <div class="form-group">
                    <label>Priority</label>
                    <select id="newReqPriority">
                        <option value="High">High</option>
                        <option value="Medium" selected>Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Delivery Location <span class="required">*</span></label>
                <input type="text" placeholder="e.g., Lab Block-5, Campus-12" id="newReqLocation">
            </div>
            <div class="form-group">
                <label>Notes / Justification</label>
                <textarea placeholder="Provide reason for this purchase request..." id="newReqNotes"></textarea>
            </div>
            <div class="form-actions">
                <button class="btn btn-primary" onclick="submitRequisition()"><i class="fa-solid fa-paper-plane"></i> Submit Requisition</button>
                <button class="btn btn-secondary" onclick="navigateTo('requisitions')"><i class="fa-solid fa-arrow-left"></i> Back to List</button>
            </div>
        </div>
    `;
}

function submitRequisition() {
    const title = document.getElementById('newReqTitle').value;
    if (!title) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    showToast('Requisition PR-2026-007 submitted successfully!', 'success');
    setTimeout(() => navigateTo('requisitions'), 1500);
}

// Filters
function filterRequisitions(searchVal) {
    const rows = document.querySelectorAll('.req-row');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchVal.toLowerCase()) ? '' : 'none';
    });
}

function filterReqByStatus(status) {
    const rows = document.querySelectorAll('.req-row');
    rows.forEach(row => {
        if (status === 'All') { row.style.display = ''; return; }
        row.style.display = row.dataset.status === status ? '' : 'none';
    });
}

function filterReqByPriority(priority) {
    const rows = document.querySelectorAll('.req-row');
    rows.forEach(row => {
        if (priority === 'All') { row.style.display = ''; return; }
        row.style.display = row.dataset.priority === priority ? '' : 'none';
    });
}

// ============================================
// PURCHASE ORDERS VIEW
// ============================================
function renderPurchaseOrders() {
    const pos = MOCK_DATA.purchaseOrders;
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-cart-shopping" style="color:var(--sap-blue);margin-right:8px;"></i>Purchase Orders</h2>
            <p>Track and manage purchase orders sent to vendors</p>
        </div>

        <div style="margin-bottom:var(--space-md); display:flex; gap:var(--space-sm);">
            <button class="btn btn-primary" onclick="showToast('Create PO from approved requisition', 'info')"><i class="fa-solid fa-plus"></i> Create PO</button>
            <button class="btn btn-ghost"><i class="fa-solid fa-download"></i> Export</button>
        </div>

        <div class="table-card">
            <div class="table-toolbar">
                <h3>Purchase Orders <span class="count-badge">${pos.length}</span></h3>
                <div class="table-toolbar-actions">
                    <input type="text" class="filter-input" placeholder="Search orders..." onkeyup="filterTable(this.value, 'poTable')">
                </div>
            </div>
            <div class="filter-bar">
                <label>Status:</label>
                <select class="filter-select" onchange="filterTableByStatus(this.value, 'poTable')">
                    <option value="All">All</option>
                    <option value="Delivered">Delivered</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Confirmed">Confirmed</option>
                </select>
                <label>Vendor:</label>
                <select class="filter-select" onchange="filterTableByCol(this.value, 'poTable', 2)">
                    <option value="All">All Vendors</option>
                    ${[...new Set(pos.map(p => p.vendor))].map(v => `<option value="${v}">${v}</option>`).join('')}
                </select>
            </div>
            <div style="overflow-x:auto;">
                <table class="data-table" id="poTable">
                    <thead>
                        <tr>
                            <th>PO Number</th>
                            <th>PR Ref</th>
                            <th>Vendor</th>
                            <th>Material</th>
                            <th>Qty</th>
                            <th>Grand Total</th>
                            <th>Delivery Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${pos.map(po => `
                            <tr onclick="showPODetail('${po.id}')">
                                <td><strong style="color:var(--sap-blue)">${po.id}</strong></td>
                                <td>${po.requisitionRef}</td>
                                <td>${po.vendor}</td>
                                <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;">${po.materialName}</td>
                                <td>${po.quantity.toLocaleString()}</td>
                                <td><strong>${formatCurrency(po.grandTotal)}</strong></td>
                                <td>${po.deliveryDate}</td>
                                <td><span class="status-badge ${getStatusClass(po.status)}">${po.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showPODetail(id) {
    const po = MOCK_DATA.purchaseOrders.find(x => x.id === id);
    if (!po) return;
    openModal(`Purchase Order — ${po.id}`, `
        <div class="detail-section">
            <div class="detail-section-title">Order Information</div>
            <div class="detail-grid">
                <div class="detail-field"><label>PO Number</label><span>${po.id}</span></div>
                <div class="detail-field"><label>Status</label><span class="status-badge ${getStatusClass(po.status)}">${po.status}</span></div>
                <div class="detail-field"><label>PR Reference</label><span style="color:var(--sap-blue);cursor:pointer;">${po.requisitionRef}</span></div>
                <div class="detail-field"><label>Created By</label><span>${po.createdBy}</span></div>
                <div class="detail-field"><label>Order Date</label><span>${po.date}</span></div>
                <div class="detail-field"><label>Delivery Date</label><span>${po.deliveryDate}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Vendor Details</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Vendor</label><span>${po.vendor}</span></div>
                <div class="detail-field"><label>Vendor ID</label><span>${po.vendorId}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Item & Pricing</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Material</label><span>${po.materialName}</span></div>
                <div class="detail-field"><label>Quantity</label><span>${po.quantity.toLocaleString()} units</span></div>
                <div class="detail-field"><label>Unit Price</label><span>${formatCurrencyFull(po.unitPrice)}</span></div>
                <div class="detail-field"><label>Base Amount</label><span>${formatCurrencyFull(po.totalAmount)}</span></div>
                <div class="detail-field"><label>GST (18%)</label><span>${formatCurrencyFull(po.gstAmount)}</span></div>
                <div class="detail-field"><label>Grand Total</label><span class="amount">${formatCurrencyFull(po.grandTotal)}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Delivery & Payment</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Payment Terms</label><span>${po.paymentTerms}</span></div>
                <div class="detail-field"><label>Shipping Address</label><span>${po.shippingAddress}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Order Timeline</div>
            <div class="detail-timeline">
                <div class="timeline-item completed">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">PO Created</div>
                    <div class="timeline-date">${po.date}</div>
                </div>
                <div class="timeline-item ${po.status === 'Confirmed' || po.status === 'In Transit' || po.status === 'Delivered' ? 'completed' : 'active'}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">Vendor Confirmed</div>
                    <div class="timeline-date">${po.status !== 'Confirmed' && po.status !== 'In Transit' && po.status !== 'Delivered' ? 'Pending' : po.date}</div>
                </div>
                <div class="timeline-item ${po.status === 'In Transit' || po.status === 'Delivered' ? 'completed' : ''}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">Shipped / In Transit</div>
                    <div class="timeline-date">${po.status === 'Delivered' || po.status === 'In Transit' ? 'Shipped' : 'Pending'}</div>
                </div>
                <div class="timeline-item ${po.status === 'Delivered' ? 'completed' : ''}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-text">Delivered</div>
                    <div class="timeline-date">${po.status === 'Delivered' ? po.deliveryDate : 'Expected: ' + po.deliveryDate}</div>
                </div>
            </div>
        </div>
    `);
}

// ============================================
// GOODS RECEIPT VIEW
// ============================================
function renderGoodsReceipt() {
    const grs = MOCK_DATA.goodsReceipts;
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-truck-ramp-box" style="color:var(--sap-blue);margin-right:8px;"></i>Goods Receipt</h2>
            <p>Record and verify incoming material deliveries</p>
        </div>

        <div style="margin-bottom:var(--space-md); display:flex; gap:var(--space-sm);">
            <button class="btn btn-primary" onclick="showToast('Create Goods Receipt for a delivered PO', 'info')"><i class="fa-solid fa-plus"></i> Post Goods Receipt</button>
            <button class="btn btn-ghost"><i class="fa-solid fa-download"></i> Export</button>
        </div>

        <div class="table-card">
            <div class="table-toolbar">
                <h3>Goods Receipts <span class="count-badge">${grs.length}</span></h3>
            </div>
            <div style="overflow-x:auto;">
                <table class="data-table" id="grTable">
                    <thead>
                        <tr>
                            <th>GR Number</th>
                            <th>PO Ref</th>
                            <th>Vendor</th>
                            <th>Material</th>
                            <th>Ordered</th>
                            <th>Received</th>
                            <th>Accepted</th>
                            <th>Damaged</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${grs.map(gr => `
                            <tr onclick="showGRDetail('${gr.id}')">
                                <td><strong style="color:var(--sap-blue)">${gr.id}</strong></td>
                                <td>${gr.poRef}</td>
                                <td>${gr.vendor}</td>
                                <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;">${gr.materialName}</td>
                                <td>${gr.quantityOrdered.toLocaleString()}</td>
                                <td>${gr.quantityReceived.toLocaleString()}</td>
                                <td style="color:var(--positive);font-weight:600;">${gr.quantityAccepted.toLocaleString()}</td>
                                <td style="color:${gr.quantityDamaged > 0 ? 'var(--negative)' : 'var(--text-secondary)'};font-weight:600;">${gr.quantityDamaged}</td>
                                <td><span class="status-badge ${getStatusClass(gr.status)}">${gr.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Inspection Summary Cards -->
        <div class="kpi-grid" style="margin-top:var(--space-md);">
            <div class="kpi-card green">
                <div class="kpi-icon"><i class="fa-solid fa-check-double"></i></div>
                <div class="kpi-label">Total Accepted</div>
                <div class="kpi-value">1,997</div>
                <div class="kpi-sub">across 2 receipts</div>
            </div>
            <div class="kpi-card red">
                <div class="kpi-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <div class="kpi-label">Total Damaged</div>
                <div class="kpi-value">3</div>
                <div class="kpi-sub">warranty claim raised</div>
            </div>
            <div class="kpi-card orange">
                <div class="kpi-icon"><i class="fa-solid fa-hourglass-half"></i></div>
                <div class="kpi-label">Pending Deliveries</div>
                <div class="kpi-value">1</div>
                <div class="kpi-sub">HP Printers - ETA Apr 20</div>
            </div>
        </div>
    `;
}

function showGRDetail(id) {
    const gr = MOCK_DATA.goodsReceipts.find(x => x.id === id);
    if (!gr) return;
    openModal(`Goods Receipt — ${gr.id}`, `
        <div class="detail-section">
            <div class="detail-section-title">Receipt Information</div>
            <div class="detail-grid">
                <div class="detail-field"><label>GR Number</label><span>${gr.id}</span></div>
                <div class="detail-field"><label>Status</label><span class="status-badge ${getStatusClass(gr.status)}">${gr.status}</span></div>
                <div class="detail-field"><label>PO Reference</label><span style="color:var(--sap-blue);">${gr.poRef}</span></div>
                <div class="detail-field"><label>Vendor</label><span>${gr.vendor}</span></div>
                <div class="detail-field"><label>Receipt Date</label><span>${gr.date}</span></div>
                <div class="detail-field"><label>Received By</label><span>${gr.receivedBy}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Material & Quantity</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Material</label><span>${gr.materialName}</span></div>
                <div class="detail-field"><label>Quantity Ordered</label><span>${gr.quantityOrdered.toLocaleString()}</span></div>
                <div class="detail-field"><label>Quantity Received</label><span>${gr.quantityReceived.toLocaleString()}</span></div>
                <div class="detail-field"><label>Accepted</label><span style="color:var(--positive);font-weight:700;">${gr.quantityAccepted.toLocaleString()}</span></div>
                <div class="detail-field"><label>Damaged</label><span style="color:${gr.quantityDamaged > 0 ? 'var(--negative)' : 'inherit'};font-weight:700;">${gr.quantityDamaged}</span></div>
                <div class="detail-field"><label>Storage Location</label><span>${gr.storageLocation}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Inspection</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Inspection Status</label><span class="status-badge ${gr.inspectionStatus === 'Completed' ? 'completed' : 'pending'}">${gr.inspectionStatus}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Remarks</div>
            <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.6;">${gr.remarks}</p>
        </div>
    `);
}

// ============================================
// INVOICES & PAYMENTS VIEW
// ============================================
function renderInvoices() {
    const invs = MOCK_DATA.invoices;
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-file-invoice-dollar" style="color:var(--sap-blue);margin-right:8px;"></i>Invoices & Payments</h2>
            <p>Manage vendor invoices and track payment status</p>
        </div>

        <!-- Payment Summary -->
        <div class="kpi-grid">
            <div class="kpi-card green">
                <div class="kpi-icon"><i class="fa-solid fa-check-circle"></i></div>
                <div class="kpi-label">Total Paid</div>
                <div class="kpi-value">${formatCurrency(25370000)}</div>
                <div class="kpi-sub">1 invoice fully paid</div>
            </div>
            <div class="kpi-card orange">
                <div class="kpi-icon"><i class="fa-solid fa-hourglass-half"></i></div>
                <div class="kpi-label">Pending Payments</div>
                <div class="kpi-value">${formatCurrency(27022000)}</div>
                <div class="kpi-sub">2 invoices pending</div>
            </div>
            <div class="kpi-card blue">
                <div class="kpi-icon"><i class="fa-solid fa-receipt"></i></div>
                <div class="kpi-label">Total Invoiced</div>
                <div class="kpi-value">${formatCurrency(77762000)}</div>
                <div class="kpi-sub">3 invoices total</div>
            </div>
        </div>

        <div class="table-card">
            <div class="table-toolbar">
                <h3>Invoices <span class="count-badge">${invs.length}</span></h3>
                <div class="table-toolbar-actions">
                    <button class="btn btn-ghost btn-sm"><i class="fa-solid fa-filter"></i> Filter</button>
                    <button class="btn btn-ghost btn-sm"><i class="fa-solid fa-download"></i> Export</button>
                </div>
            </div>
            <div style="overflow-x:auto;">
                <table class="data-table" id="invTable">
                    <thead>
                        <tr>
                            <th>Invoice No</th>
                            <th>PO Ref</th>
                            <th>Vendor</th>
                            <th>Total Amount</th>
                            <th>Paid</th>
                            <th>Balance Due</th>
                            <th>Due Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${invs.map(inv => `
                            <tr onclick="showInvoiceDetail('${inv.id}')">
                                <td><strong style="color:var(--sap-blue)">${inv.id}</strong></td>
                                <td>${inv.poRef}</td>
                                <td>${inv.vendor}</td>
                                <td><strong>${formatCurrency(inv.totalAmount)}</strong></td>
                                <td style="color:var(--positive);">${formatCurrency(inv.advancePaid)}</td>
                                <td style="color:${inv.balanceDue > 0 ? 'var(--negative)' : 'var(--positive)'};font-weight:600;">${formatCurrency(inv.balanceDue)}</td>
                                <td>${inv.dueDate}</td>
                                <td><span class="status-badge ${getStatusClass(inv.paymentStatus)}">${inv.paymentStatus}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showInvoiceDetail(id) {
    const inv = MOCK_DATA.invoices.find(x => x.id === id);
    if (!inv) return;
    const paidPercent = inv.totalAmount > 0 ? Math.round((inv.advancePaid / inv.totalAmount) * 100) : 0;
    openModal(`Invoice — ${inv.id}`, `
        <div class="detail-section">
            <div class="detail-section-title">Invoice Information</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Invoice Number</label><span>${inv.id}</span></div>
                <div class="detail-field"><label>Payment Status</label><span class="status-badge ${getStatusClass(inv.paymentStatus)}">${inv.paymentStatus}</span></div>
                <div class="detail-field"><label>PO Reference</label><span style="color:var(--sap-blue);">${inv.poRef}</span></div>
                <div class="detail-field"><label>GR Reference</label><span style="color:var(--sap-blue);">${inv.grRef}</span></div>
                <div class="detail-field"><label>Vendor</label><span>${inv.vendor}</span></div>
                <div class="detail-field"><label>Invoice Date</label><span>${inv.invoiceDate}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Amount Details</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Base Amount</label><span>${formatCurrencyFull(inv.baseAmount)}</span></div>
                <div class="detail-field"><label>GST (18%)</label><span>${formatCurrencyFull(inv.gstAmount)}</span></div>
                <div class="detail-field"><label>Total Amount</label><span class="amount">${formatCurrencyFull(inv.totalAmount)}</span></div>
                <div class="detail-field"><label>Amount Paid</label><span style="color:var(--positive);font-weight:700;">${formatCurrencyFull(inv.advancePaid)}</span></div>
                <div class="detail-field"><label>Balance Due</label><span style="color:${inv.balanceDue > 0 ? 'var(--negative)' : 'var(--positive)'};font-weight:700;">${formatCurrencyFull(inv.balanceDue)}</span></div>
                <div class="detail-field"><label>Due Date</label><span>${inv.dueDate}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Payment Progress</div>
            <div style="background:var(--bg-primary);border-radius:var(--radius-md);padding:var(--space-md);margin-bottom:var(--space-sm);">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                    <span style="font-size:0.82rem;font-weight:600;">${paidPercent}% Paid</span>
                    <span style="font-size:0.82rem;color:var(--text-secondary);">${formatCurrency(inv.advancePaid)} / ${formatCurrency(inv.totalAmount)}</span>
                </div>
                <div style="background:var(--border-color);border-radius:10px;height:10px;overflow:hidden;">
                    <div style="background:linear-gradient(90deg,#107E3E,#2ECC71);height:100%;border-radius:10px;width:${paidPercent}%;transition:width 0.8s ease;"></div>
                </div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Payment Details</div>
            <div class="detail-grid">
                <div class="detail-field"><label>Payment Method</label><span>${inv.paymentMethod}</span></div>
                <div class="detail-field"><label>Bank Account</label><span>${inv.bankAccount}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">Remarks</div>
            <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.6;">${inv.remarks}</p>
        </div>
    `);
}

// ============================================
// REPORTS VIEW
// ============================================
function renderReports() {
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-chart-pie" style="color:var(--sap-blue);margin-right:8px;"></i>Reports & Analytics</h2>
            <p>Procurement analytics and insights</p>
        </div>

        <div class="charts-grid">
            <div class="chart-card">
                <h3><i class="fa-solid fa-chart-line"></i> Monthly Procurement Spend</h3>
                <div class="chart-wrapper">
                    <canvas id="monthlySpendChart"></canvas>
                </div>
            </div>
            <div class="chart-card">
                <h3><i class="fa-solid fa-ranking-star"></i> Top Vendors by Spend</h3>
                <div class="chart-wrapper">
                    <canvas id="vendorSpendChart"></canvas>
                </div>
            </div>
        </div>

        <div class="reports-grid" style="margin-top:var(--space-md);">
            <div class="chart-card">
                <h3><i class="fa-solid fa-file-circle-check"></i> Requisition Approval Rate</h3>
                <div style="text-align:center;padding:var(--space-lg) 0;">
                    <div style="font-size:3.5rem;font-weight:800;color:var(--positive);line-height:1;">66.7%</div>
                    <div style="font-size:0.9rem;color:var(--text-secondary);margin-top:var(--space-sm);">4 out of 6 requisitions approved</div>
                    <div style="display:flex;justify-content:center;gap:var(--space-xl);margin-top:var(--space-lg);">
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--positive);">4</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">Approved</div>
                        </div>
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--critical);">1</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">Pending</div>
                        </div>
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--negative);">1</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">Rejected</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="chart-card">
                <h3><i class="fa-solid fa-truck-fast"></i> Delivery Performance</h3>
                <div style="text-align:center;padding:var(--space-lg) 0;">
                    <div style="font-size:3.5rem;font-weight:800;color:var(--sap-blue);line-height:1;">92%</div>
                    <div style="font-size:0.9rem;color:var(--text-secondary);margin-top:var(--space-sm);">On-time delivery rate</div>
                    <div style="display:flex;justify-content:center;gap:var(--space-xl);margin-top:var(--space-lg);">
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--positive);">2</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">On Time</div>
                        </div>
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--critical);">1</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">In Transit</div>
                        </div>
                        <div>
                            <div style="font-size:1.5rem;font-weight:700;color:var(--text-secondary);">1</div>
                            <div style="font-size:0.78rem;color:var(--text-secondary);">Confirmed</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initReportCharts() {
    const ctx1 = document.getElementById('monthlySpendChart');
    if (ctx1) {
        chartInstances.monthlySpend = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Spend (₹ Lakhs)',
                    data: [0, 0, 253.7, 524.1, 0, 0],
                    borderColor: '#0A6ED1',
                    backgroundColor: 'rgba(10,110,209,0.08)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0A6ED1',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: ctx => `₹${ctx.raw} Lakhs` } }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { callback: v => `₹${v}L` }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    const ctx2 = document.getElementById('vendorSpendChart');
    if (ctx2) {
        chartInstances.vendorSpend = new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Dell India', 'HP India', 'Logitech', 'D-Link'],
                datasets: [{
                    data: [507.4, 16.8, 16.5, 4.4],
                    backgroundColor: ['#0A6ED1', '#107E3E', '#E9730C', '#7B48A5'],
                    borderWidth: 0,
                    spacing: 3,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 16, usePointStyle: true, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: { callbacks: { label: ctx => `₹${ctx.raw} Lakhs` } }
                }
            }
        });
    }
}

// ============================================
// SETTINGS VIEW
// ============================================
function renderSettings() {
    return `
        <div class="page-header">
            <h2><i class="fa-solid fa-gear" style="color:var(--sap-blue);margin-right:8px;"></i>Settings</h2>
            <p>Application preferences and configuration</p>
        </div>

        <div class="settings-card">
            <h3 style="font-size:1rem;font-weight:600;margin-bottom:var(--space-lg);"><i class="fa-solid fa-building" style="color:var(--sap-blue);margin-right:8px;"></i>Company Configuration</h3>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Company Code</div>
                    <div class="settings-desc">${MOCK_DATA.company.code}</div>
                </div>
                <span style="color:var(--text-secondary);font-size:0.85rem;">${MOCK_DATA.company.name}</span>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Purchase Organization</div>
                    <div class="settings-desc">${MOCK_DATA.company.purchaseOrg}</div>
                </div>
                <span style="color:var(--text-secondary);font-size:0.85rem;">${MOCK_DATA.company.plant}</span>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Location</div>
                    <div class="settings-desc">${MOCK_DATA.company.city}, ${MOCK_DATA.company.state}</div>
                </div>
                <span style="color:var(--text-secondary);font-size:0.85rem;">Currency: ${MOCK_DATA.company.currency}</span>
            </div>
        </div>

        <div class="settings-card" style="margin-top:var(--space-md);">
            <h3 style="font-size:1rem;font-weight:600;margin-bottom:var(--space-lg);"><i class="fa-solid fa-palette" style="color:var(--sap-blue);margin-right:8px;"></i>Preferences</h3>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Email Notifications</div>
                    <div class="settings-desc">Receive alerts for PO approvals, deliveries & payments</div>
                </div>
                <label class="toggle">
                    <input type="checkbox" checked>
                    <span class="toggle-slider"></span>
                </label>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Auto-create GR on Delivery</div>
                    <div class="settings-desc">Automatically create goods receipt when shipment is delivered</div>
                </div>
                <label class="toggle">
                    <input type="checkbox">
                    <span class="toggle-slider"></span>
                </label>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Payment Reminders</div>
                    <div class="settings-desc">Send reminders 5 days before invoice due date</div>
                </div>
                <label class="toggle">
                    <input type="checkbox" checked>
                    <span class="toggle-slider"></span>
                </label>
            </div>
        </div>

        <div class="settings-card" style="margin-top:var(--space-md);">
            <h3 style="font-size:1rem;font-weight:600;margin-bottom:var(--space-lg);"><i class="fa-solid fa-info-circle" style="color:var(--sap-blue);margin-right:8px;"></i>About</h3>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Application</div>
                    <div class="settings-desc">SAP Fiori — Procure-to-Pay (P2P)</div>
                </div>
                <span style="color:var(--text-secondary);font-size:0.85rem;">v1.0.0</span>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Technology</div>
                    <div class="settings-desc">SAPUI5 / Fiori Design | HTML, CSS, JavaScript</div>
                </div>
            </div>
            <div class="settings-item">
                <div>
                    <div class="settings-label">Developed By</div>
                    <div class="settings-desc">KIIT University — SAP Fiori Developer Course</div>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// GENERIC TABLE HELPERS
// ============================================
function filterTable(searchVal, tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchVal.toLowerCase()) ? '' : 'none';
    });
}

function filterTableByStatus(status, tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        if (status === 'All') { row.style.display = ''; return; }
        const statusCell = row.querySelector('.status-badge');
        if (statusCell) {
            row.style.display = statusCell.textContent.trim() === status ? '' : 'none';
        }
    });
}

function filterTableByCol(value, tableId, colIndex) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        if (value === 'All') { row.style.display = ''; return; }
        const cells = row.querySelectorAll('td');
        if (cells[colIndex]) {
            row.style.display = cells[colIndex].textContent.trim() === value ? '' : 'none';
        }
    });
}
