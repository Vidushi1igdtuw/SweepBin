let vacuumOn = true;

/* Control Buttons */
function startVacuum() {
    document.getElementById("vacuumStatus").innerText = "Active";
    document.getElementById("vacuumStatus").className = "status active";
    document.getElementById("alertText").innerText = "Vacuum cleaning started";
}

function stopVacuum() {
    document.getElementById("vacuumStatus").innerText = "Stopped";
    document.getElementById("vacuumStatus").className = "status inactive";
    document.getElementById("alertText").innerText = "Vacuum cleaning stopped";
}

function emptyBin() {
    document.getElementById("wetLevel").innerText = "0%";
    document.getElementById("dryLevel").innerText = "0%";
    document.getElementById("alertText").innerText = "Bin emptied successfully";
}

/* Hardcoded Graphs */
const wasteCanvas = document.getElementById("wasteGraph");
const wasteCtx = wasteCanvas.getContext("2d");

wasteCanvas.width = 400;
wasteCanvas.height = 250;

wasteCtx.fillStyle = "#ffffff";
wasteCtx.font = "16px Arial";
wasteCtx.fillText("Waste Level (%)", 140, 20);

/* Wet */
wasteCtx.fillStyle = "#00bfff";
wasteCtx.fillRect(100, 200 - 120, 60, 120);
wasteCtx.fillText("Wet", 115, 220);

/* Dry */
wasteCtx.fillStyle = "#00ff99";
wasteCtx.fillRect(220, 200 - 80, 60, 80);
wasteCtx.fillText("Dry", 235, 220);

/* Cleaning Activity */
const cleanCanvas = document.getElementById("cleaningGraph");
const cleanCtx = cleanCanvas.getContext("2d");

cleanCanvas.width = 400;
cleanCanvas.height = 250;

cleanCtx.fillStyle = "#ffffff";
cleanCtx.font = "16px Arial";
cleanCtx.fillText("Cleaning Activity", 130, 20);

cleanCtx.strokeStyle = "#00bfff";
cleanCtx.lineWidth = 3;

cleanCtx.beginPath();
cleanCtx.moveTo(50, 180);
cleanCtx.lineTo(120, 140);
cleanCtx.lineTo(190, 160);
cleanCtx.lineTo(260, 100);
cleanCtx.lineTo(330, 130);
cleanCtx.stroke();
