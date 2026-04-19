/* ============================================
   MOCK DATA — KIIT University P2P Scenario
   College buying PCs, Printers, UPS, etc.
   ============================================ */

const MOCK_DATA = {

    // --- Company Info ---
    company: {
        name: "KIIT University",
        code: "KIIT-1000",
        city: "Bhubaneswar",
        state: "Odisha",
        purchaseOrg: "KIIT-PO01",
        plant: "KIIT-PLT1",
        currency: "INR"
    },

    // --- Vendors ---
    vendors: [
        { id: "V-10001", name: "Dell India Pvt. Ltd.", city: "Bengaluru", contact: "Rajesh Kumar", phone: "+91-80-4567-8901", email: "sales@dell.co.in", rating: 4.6 },
        { id: "V-10002", name: "HP India Sales Pvt. Ltd.", city: "Gurugram", contact: "Priya Singh", phone: "+91-124-456-7890", email: "orders@hp.co.in", rating: 4.3 },
        { id: "V-10003", name: "Logitech India Pvt. Ltd.", city: "Mumbai", contact: "Amit Patel", phone: "+91-22-3456-7890", email: "b2b@logitech.co.in", rating: 4.5 },
        { id: "V-10004", name: "APC by Schneider Electric", city: "Chennai", contact: "Deepak Menon", phone: "+91-44-2567-8901", email: "support@apc.co.in", rating: 4.2 },
        { id: "V-10005", name: "LG Electronics India", city: "Noida", contact: "Sunita Rao", phone: "+91-120-456-7890", email: "business@lg.co.in", rating: 4.4 }
    ],

    // --- Materials ---
    materials: [
        { id: "MAT-001", name: "Dell OptiPlex 3000 Desktop (i5/16GB/512GB SSD)", category: "Computers", unit: "EA", price: 43000 },
        { id: "MAT-002", name: "HP LaserJet Pro M404dn Printer", category: "Printers", unit: "EA", price: 30000 },
        { id: "MAT-003", name: "Logitech MK270 Wireless Keyboard & Mouse Combo", category: "Peripherals", unit: "SET", price: 1500 },
        { id: "MAT-004", name: "APC Back-UPS 1100VA (BX1100C-IN)", category: "UPS", unit: "EA", price: 7000 },
        { id: "MAT-005", name: "LG 24MP400 24-inch IPS Monitor", category: "Monitors", unit: "EA", price: 12000 },
        { id: "MAT-006", name: "Cat6 Ethernet Cable (3m)", category: "Networking", unit: "EA", price: 250 },
        { id: "MAT-007", name: "D-Link 24-Port Gigabit Switch", category: "Networking", unit: "EA", price: 8500 }
    ],

    // --- Purchase Requisitions ---
    requisitions: [
        {
            id: "PR-2026-001",
            title: "Desktop PCs for Computer Lab Block-5",
            requestedBy: "Dr. Anand Sharma",
            department: "School of Computer Engineering",
            date: "2026-03-10",
            materialId: "MAT-001",
            materialName: "Dell OptiPlex 3000 Desktop (i5/16GB/512GB SSD)",
            quantity: 1000,
            unitPrice: 45000,
            estimatedTotal: 45000000,
            deliveryLocation: "Lab Block-5, Campus-12",
            priority: "High",
            status: "Approved",
            approvedBy: "Prof. R.K. Mishra (HOD)",
            approvedDate: "2026-03-12",
            notes: "Urgent requirement for new computer lab setup. Current lab has outdated systems from 2019."
        },
        {
            id: "PR-2026-002",
            title: "Laser Printers for Lab & Admin Office",
            requestedBy: "Mr. Rajiv Mohanty",
            department: "IT Infrastructure",
            date: "2026-03-14",
            materialId: "MAT-002",
            materialName: "HP LaserJet Pro M404dn Printer",
            quantity: 50,
            unitPrice: 30000,
            estimatedTotal: 1500000,
            deliveryLocation: "Admin Building & Lab Block-5",
            priority: "Medium",
            status: "Approved",
            approvedBy: "Dr. S.K. Panda (CIO)",
            approvedDate: "2026-03-16",
            notes: "Replacing old inkjet printers with laser printers for better efficiency."
        },
        {
            id: "PR-2026-003",
            title: "UPS Units for Power Backup",
            requestedBy: "Mr. Suresh Behera",
            department: "Electrical Maintenance",
            date: "2026-03-18",
            materialId: "MAT-004",
            materialName: "APC Back-UPS 1100VA (BX1100C-IN)",
            quantity: 200,
            unitPrice: 7000,
            estimatedTotal: 1400000,
            deliveryLocation: "Lab Block-5, Server Room",
            priority: "High",
            status: "Pending",
            approvedBy: "-",
            approvedDate: "-",
            notes: "Required to protect new desktops from power fluctuations during monsoon season."
        },
        {
            id: "PR-2026-004",
            title: "Keyboard & Mouse Sets for All Lab PCs",
            requestedBy: "Dr. Anand Sharma",
            department: "School of Computer Engineering",
            date: "2026-03-15",
            materialId: "MAT-003",
            materialName: "Logitech MK270 Wireless Keyboard & Mouse Combo",
            quantity: 1000,
            unitPrice: 1500,
            estimatedTotal: 1500000,
            deliveryLocation: "Lab Block-5, Campus-12",
            priority: "Medium",
            status: "Approved",
            approvedBy: "Prof. R.K. Mishra (HOD)",
            approvedDate: "2026-03-17",
            notes: "Wireless combo sets for clean desk setup in the new lab."
        },
        {
            id: "PR-2026-005",
            title: "24-inch Monitors for Faculty Research Lab",
            requestedBy: "Dr. Meera Nayak",
            department: "School of Electronics",
            date: "2026-03-20",
            materialId: "MAT-005",
            materialName: "LG 24MP400 24-inch IPS Monitor",
            quantity: 100,
            unitPrice: 12000,
            estimatedTotal: 1200000,
            deliveryLocation: "Research Block-3",
            priority: "Low",
            status: "Rejected",
            approvedBy: "Budget Committee",
            approvedDate: "2026-03-25",
            notes: "Rejected — current fiscal year budget exceeded. Resubmit in next quarter."
        },
        {
            id: "PR-2026-006",
            title: "Network Switches for Lab Connectivity",
            requestedBy: "Mr. Rajiv Mohanty",
            department: "IT Infrastructure",
            date: "2026-03-22",
            materialId: "MAT-007",
            materialName: "D-Link 24-Port Gigabit Switch",
            quantity: 45,
            unitPrice: 8500,
            estimatedTotal: 382500,
            deliveryLocation: "Lab Block-5, Network Room",
            priority: "High",
            status: "Approved",
            approvedBy: "Dr. S.K. Panda (CIO)",
            approvedDate: "2026-03-24",
            notes: "Required to connect all 1000 PCs in the new lab with gigabit LAN."
        }
    ],

    // --- Purchase Orders ---
    purchaseOrders: [
        {
            id: "PO-2026-0045",
            requisitionRef: "PR-2026-001",
            vendor: "Dell India Pvt. Ltd.",
            vendorId: "V-10001",
            date: "2026-03-15",
            materialName: "Dell OptiPlex 3000 Desktop (i5/16GB/512GB SSD)",
            quantity: 1000,
            unitPrice: 43000,
            totalAmount: 43000000,
            gstAmount: 7740000,
            grandTotal: 50740000,
            deliveryDate: "2026-04-15",
            paymentTerms: "50% Advance, 50% after Delivery",
            status: "Delivered",
            createdBy: "Mr. Alok Dash (Procurement Manager)",
            shippingAddress: "Lab Block-5, KIIT Campus-12, Bhubaneswar, Odisha - 751024"
        },
        {
            id: "PO-2026-0046",
            requisitionRef: "PR-2026-002",
            vendor: "HP India Sales Pvt. Ltd.",
            vendorId: "V-10002",
            date: "2026-03-20",
            materialName: "HP LaserJet Pro M404dn Printer",
            quantity: 50,
            unitPrice: 28500,
            totalAmount: 1425000,
            gstAmount: 256500,
            grandTotal: 1681500,
            deliveryDate: "2026-04-20",
            paymentTerms: "Net 30 Days",
            status: "In Transit",
            createdBy: "Mr. Alok Dash (Procurement Manager)",
            shippingAddress: "Admin Building, KIIT Campus-6, Bhubaneswar, Odisha - 751024"
        },
        {
            id: "PO-2026-0047",
            requisitionRef: "PR-2026-004",
            vendor: "Logitech India Pvt. Ltd.",
            vendorId: "V-10003",
            date: "2026-03-22",
            materialName: "Logitech MK270 Wireless Keyboard & Mouse Combo",
            quantity: 1000,
            unitPrice: 1400,
            totalAmount: 1400000,
            gstAmount: 252000,
            grandTotal: 1652000,
            deliveryDate: "2026-04-10",
            paymentTerms: "Net 30 Days",
            status: "Delivered",
            createdBy: "Mr. Alok Dash (Procurement Manager)",
            shippingAddress: "Lab Block-5, KIIT Campus-12, Bhubaneswar, Odisha - 751024"
        },
        {
            id: "PO-2026-0048",
            requisitionRef: "PR-2026-006",
            vendor: "D-Link India",
            vendorId: "V-10006",
            date: "2026-03-28",
            materialName: "D-Link 24-Port Gigabit Switch",
            quantity: 45,
            unitPrice: 8200,
            totalAmount: 369000,
            gstAmount: 66420,
            grandTotal: 435420,
            deliveryDate: "2026-04-18",
            paymentTerms: "Net 30 Days",
            status: "Confirmed",
            createdBy: "Mr. Alok Dash (Procurement Manager)",
            shippingAddress: "Lab Block-5, KIIT Campus-12, Bhubaneswar, Odisha - 751024"
        }
    ],

    // --- Goods Receipts ---
    goodsReceipts: [
        {
            id: "GR-2026-078",
            poRef: "PO-2026-0045",
            vendor: "Dell India Pvt. Ltd.",
            materialName: "Dell OptiPlex 3000 Desktop (i5/16GB/512GB SSD)",
            date: "2026-04-14",
            quantityOrdered: 1000,
            quantityReceived: 1000,
            quantityAccepted: 997,
            quantityDamaged: 3,
            receivedBy: "Mr. Bikash Patel (Store Keeper)",
            storageLocation: "IT Warehouse, KIIT Campus-12",
            inspectionStatus: "Completed",
            status: "Completed",
            remarks: "3 units arrived with damaged screens. Replacement requested from Dell under warranty."
        },
        {
            id: "GR-2026-079",
            poRef: "PO-2026-0047",
            vendor: "Logitech India Pvt. Ltd.",
            materialName: "Logitech MK270 Wireless Keyboard & Mouse Combo",
            date: "2026-04-09",
            quantityOrdered: 1000,
            quantityReceived: 1000,
            quantityAccepted: 1000,
            quantityDamaged: 0,
            receivedBy: "Mr. Bikash Patel (Store Keeper)",
            storageLocation: "IT Warehouse, KIIT Campus-12",
            inspectionStatus: "Completed",
            status: "Completed",
            remarks: "All units received in perfect condition. Quality check passed."
        },
        {
            id: "GR-2026-080",
            poRef: "PO-2026-0046",
            vendor: "HP India Sales Pvt. Ltd.",
            materialName: "HP LaserJet Pro M404dn Printer",
            date: "-",
            quantityOrdered: 50,
            quantityReceived: 0,
            quantityAccepted: 0,
            quantityDamaged: 0,
            receivedBy: "-",
            storageLocation: "IT Warehouse, KIIT Campus-6",
            inspectionStatus: "Pending",
            status: "Pending",
            remarks: "Shipment expected by April 20, 2026. Tracking ID: HP-SHP-88421-IN"
        }
    ],

    // --- Invoices ---
    invoices: [
        {
            id: "INV-DELL-88421",
            poRef: "PO-2026-0045",
            grRef: "GR-2026-078",
            vendor: "Dell India Pvt. Ltd.",
            invoiceDate: "2026-04-15",
            baseAmount: 43000000,
            gstAmount: 7740000,
            totalAmount: 50740000,
            advancePaid: 25370000,
            balanceDue: 25370000,
            dueDate: "2026-05-15",
            paymentStatus: "Partially Paid",
            paymentMethod: "NEFT",
            bankAccount: "SBI KIIT Campus Branch - A/C: 38765432190",
            remarks: "50% advance already paid as per PO terms. Balance due on May 15."
        },
        {
            id: "INV-LOG-55210",
            poRef: "PO-2026-0047",
            grRef: "GR-2026-079",
            vendor: "Logitech India Pvt. Ltd.",
            invoiceDate: "2026-04-10",
            baseAmount: 1400000,
            gstAmount: 252000,
            totalAmount: 1652000,
            advancePaid: 0,
            balanceDue: 1652000,
            dueDate: "2026-05-10",
            paymentStatus: "Pending",
            paymentMethod: "-",
            bankAccount: "SBI KIIT Campus Branch - A/C: 38765432190",
            remarks: "Payment due within 30 days as per Net 30 terms."
        },
        {
            id: "INV-DELL-88450",
            poRef: "PO-2026-0045",
            grRef: "GR-2026-078",
            vendor: "Dell India Pvt. Ltd.",
            invoiceDate: "2026-03-16",
            baseAmount: 21500000,
            gstAmount: 3870000,
            totalAmount: 25370000,
            advancePaid: 25370000,
            balanceDue: 0,
            dueDate: "2026-03-16",
            paymentStatus: "Paid",
            paymentMethod: "NEFT",
            bankAccount: "SBI KIIT Campus Branch - A/C: 38765432190",
            remarks: "Advance payment of 50% as per PO-2026-0045 terms."
        }
    ],

    // --- Recent Activity Timeline ---
    activities: [
        { icon: "fa-solid fa-truck", type: "green", text: "1000 Dell Desktops delivered to IT Warehouse", time: "Today, 10:30 AM", date: "2026-04-14" },
        { icon: "fa-solid fa-clipboard-check", type: "blue", text: "GR-2026-078 inspection completed — 997 accepted, 3 damaged", time: "Today, 2:15 PM", date: "2026-04-14" },
        { icon: "fa-solid fa-file-invoice-dollar", type: "orange", text: "Invoice INV-DELL-88421 received for ₹5.07 Cr", time: "Yesterday, 11:00 AM", date: "2026-04-15" },
        { icon: "fa-solid fa-boxes-stacked", type: "green", text: "1000 Logitech KB+Mouse sets received & verified", time: "Apr 9, 4:30 PM", date: "2026-04-09" },
        { icon: "fa-solid fa-cart-shopping", type: "blue", text: "PO-2026-0048 created for D-Link Switches", time: "Mar 28, 9:00 AM", date: "2026-03-28" },
        { icon: "fa-solid fa-ban", type: "orange", text: "PR-2026-005 for LG Monitors rejected — budget exceeded", time: "Mar 25, 3:45 PM", date: "2026-03-25" },
        { icon: "fa-solid fa-check-circle", type: "green", text: "PR-2026-006 approved for 45 network switches", time: "Mar 24, 10:00 AM", date: "2026-03-24" },
        { icon: "fa-solid fa-money-bill-transfer", type: "blue", text: "₹2.54 Cr advance payment sent to Dell India via NEFT", time: "Mar 16, 12:00 PM", date: "2026-03-16" }
    ],

    // --- Dashboard KPIs ---
    kpis: {
        totalRequisitions: 6,
        approvedRequisitions: 4,
        activePOs: 4,
        pendingDeliveries: 2,
        totalSpend: 54508920,
        pendingPayments: 27022000
    }
};

// --- Utility: Format Indian Currency ---
function formatCurrency(amount) {
    if (amount >= 10000000) {
        return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    } else if (amount >= 100000) {
        return '₹' + (amount / 100000).toFixed(2) + ' L';
    } else {
        return '₹' + amount.toLocaleString('en-IN');
    }
}

function formatCurrencyFull(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

function getStatusClass(status) {
    const map = {
        'Approved': 'approved',
        'Pending': 'pending',
        'Rejected': 'rejected',
        'Delivered': 'delivered',
        'In Transit': 'in-transit',
        'Confirmed': 'confirmed',
        'Completed': 'completed',
        'Paid': 'paid',
        'Partially Paid': 'partially-paid',
        'Overdue': 'overdue',
        'Processing': 'processing',
        'In Progress': 'in-progress'
    };
    return map[status] || 'pending';
}
