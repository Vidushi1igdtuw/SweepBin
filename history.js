/* =========================
   WASTE COLLECTION GRAPH
   ========================= */

const wasteCanvas = document.getElementById("wasteHistoryGraph");
const wc = wasteCanvas.getContext("2d");

wasteCanvas.width = 420;
wasteCanvas.height = 260;

const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
const wasteKg = [35, 50, 42, 60];

wc.fillStyle = "#ffffff";
wc.font = "16px Arial";
wc.fillText("Weekly Waste Collected (kg)", 90, 20);

/* Axes */
wc.strokeStyle = "#cccccc";
wc.beginPath();
wc.moveTo(50, 40);
wc.lineTo(50, 220);
wc.lineTo(380, 220);
wc.stroke();

/* Bars */
wasteKg.forEach((value, i) => {
    const x = 80 + i * 70;
    const height = value * 2;

    wc.fillStyle = "#00bfff";
    wc.fillRect(x, 220 - height, 40, height);

    wc.fillStyle = "#ffffff";
    wc.fillText(weeks[i], x - 5, 245);
    wc.fillText(value + "kg", x - 2, 210 - height);
});

/* =========================
   VACUUM ACTIVITY GRAPH
   ========================= */

const vacuumCanvas = document.getElementById("vacuumHistoryGraph");
const vc = vacuumCanvas.getContext("2d");

vacuumCanvas.width = 420;
vacuumCanvas.height = 260;

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const sessions = [2, 4, 3, 5, 4];

vc.fillStyle = "#ffffff";
vc.font = "16px Arial";
vc.fillText("Daily Vacuum Cleaning Sessions", 80, 20);

/* Axes */
vc.strokeStyle = "#cccccc";
vc.beginPath();
vc.moveTo(50, 40);
vc.lineTo(50, 220);
vc.lineTo(380, 220);
vc.stroke();

/* Line */
vc.strokeStyle = "#00ff99";
vc.lineWidth = 3;
vc.beginPath();

sessions.forEach((val, i) => {
    const x = 80 + i * 65;
    const y = 220 - val * 25;

    if (i === 0) vc.moveTo(x, y);
    else vc.lineTo(x, y);

    vc.fillStyle = "#00ff99";
    vc.beginPath();
    vc.arc(x, y, 4, 0, Math.PI * 2);
    vc.fill();

    vc.fillStyle = "#ffffff";
    vc.fillText(days[i], x - 10, 245);
    vc.fillText(val, x - 5, y - 10);
});

vc.stroke();

/* =========================
   TABLE DATA
   ========================= */

const historyData = [
    { date: "29 Jan 2026", time: "10:15 AM", event: "Wet waste segregated", status: "Success" },
    { date: "29 Jan 2026", time: "10:22 AM", event: "Dry waste segregated", status: "Success" },
    { date: "29 Jan 2026", time: "10:40 AM", event: "Vacuum cleaning started", status: "Info" },
    { date: "29 Jan 2026", time: "11:00 AM", event: "Bin 80% full", status: "Warning" },
    { date: "29 Jan 2026", time: "11:10 AM", event: "Bin emptied", status: "Success" }
];

const tableBody = document.getElementById("historyData");

historyData.forEach(item => {
    let cls = "status-info";
    if (item.status === "Success") cls = "status-success";
    if (item.status === "Warning") cls = "status-warning";

    tableBody.innerHTML += `
        <tr>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>${item.event}</td>
            <td class="${cls}">${item.status}</td>
        </tr>
    `;
});
