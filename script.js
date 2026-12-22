/* =====================================================
   STRESSLAB
   EMT 5203 - EXPERIMENTAL STRESS ANALYSIS
   STEP 3: 2D STRESS ANALYSIS
   STEP 4: STRAIN ROSETTE ANALYSIS
===================================================== */

/* 1. NAVIGATION */

const navigationButtons = document.querySelectorAll(".nav-btn");
const pageSections = document.querySelectorAll(".page-section");

navigationButtons.forEach(button => {
    button.addEventListener("click", () => {
        const target = button.dataset.section;

        navigationButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        pageSections.forEach(section =>
            section.classList.remove("active")
        );

        button.classList.add("active");
        document.getElementById(target).classList.add("active");

        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

/* 2. HELPER FUNCTIONS */

function getNumber(id) {
    const field = document.getElementById(id);

    if (!field || field.value.trim() === "") {
        throw new Error("Please fill in all required input fields.");
    }

    const number = Number(field.value);

    if (!Number.isFinite(number)) {
        throw new Error("Please enter valid numerical values.");
    }

    return number;
}

function formatNumber(value) {
    if (Math.abs(value) < 1e-10) value = 0;
    return value.toFixed(3);
}

function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
}

function normalizeAngle(angle) {
    return ((angle % 180) + 180) % 180;
}

function displayResult(id, value, unit) {
    document.getElementById(id).textContent =
        formatNumber(value) + " " + unit;
}

/* 3. 2D STRESS ANALYSIS */

function calculateStress() {
    try {
        const sx = getNumber("sigmaX");
        const sy = getNumber("sigmaY");
        const txy = getNumber("tauXY");
        const theta = getNumber("planeAngle");

        const angle = degreesToRadians(theta);
        const average = (sx + sy) / 2;

        const radius = Math.hypot(
            (sx - sy) / 2,
            txy
        );

        const sigma1 = average + radius;
        const sigma2 = average - radius;

        const principalAngle = normalizeAngle(
            0.5 * Math.atan2(2 * txy, sx - sy) * 180 / Math.PI
        );

        const secondPrincipalAngle =
            normalizeAngle(principalAngle + 90);

        const maxShear = radius;
        const doubleAngle = 2 * angle;

        const normalStress =
            average +
            ((sx - sy) / 2) * Math.cos(doubleAngle) +
            txy * Math.sin(doubleAngle);

        const shearStress =
            -((sx - sy) / 2) * Math.sin(doubleAngle) +
            txy * Math.cos(doubleAngle);

        displayResult("sigma1", sigma1, "MPa");
        displayResult("sigma2", sigma2, "MPa");
        displayResult("maxShear", maxShear, "MPa");
        displayResult("principalAngle", principalAngle, "°");
        displayResult("secondPrincipalAngle", secondPrincipalAngle, "°");
        displayResult("normalStress", normalStress, "MPa");
        displayResult("shearStress", shearStress, "MPa");

        drawMohrCircle(
            sx, sy, txy, average, radius,
            normalStress, shearStress, theta
        );

        drawStressElement(normalStress, shearStress, theta);

        document.getElementById("mohrPlaceholder").style.display = "none";
        document.getElementById("elementPlaceholder").style.display = "none";

    } catch (error) {
        alert(error.message);
    }
}

/* 4. CANVAS PREPARATION */

function prepareCanvas(id) {
    const canvas = document.getElementById(id);

    if (!canvas) {
        throw new Error("Canvas not found: " + id);
    }

    const width = canvas.clientWidth || 600;
    const height = 320;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    return { canvas, ctx, width, height };
}

/* 5. MOHR'S CIRCLE FOR STRESS */

function drawMohrCircle(
    sx, sy, txy, average, radius,
    normalStress, shearStress, theta
) {
    const { ctx, width, height } = prepareCanvas("mohrCanvas");

    const centerX = width / 2;
    const centerY = height / 2;

    const maxValue = Math.max(
        Math.abs(sx), Math.abs(sy), Math.abs(txy),
        Math.abs(normalStress), Math.abs(shearStress),
        Math.abs(average) + radius, 1
    );

    const scale = Math.min(
        (width - 110) / (2 * maxValue * 1.2),
        (height - 90) / (2 * maxValue * 1.2)
    );

    const X = value => centerX + value * scale;
    const Y = value => centerY - value * scale;

    ctx.strokeStyle = "#8392a6";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(35, centerY);
    ctx.lineTo(width - 20, centerY);
    ctx.moveTo(centerX, 15);
    ctx.lineTo(centerX, height - 25);
    ctx.stroke();

    ctx.fillStyle = "#34445a";
    ctx.font = "12px Arial";
    ctx.fillText("Normal stress σ (MPa)", width - 155, centerY - 12);
    ctx.fillText("Shear stress τ (MPa)", centerX + 10, 18);

    ctx.beginPath();
    ctx.arc(X(average), Y(0), radius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = "#2379c3";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#172b45";
    ctx.beginPath();
    ctx.arc(X(average), Y(0), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("C", X(average) + 7, Y(0) - 8);

    drawPoint(ctx, X(sx), Y(txy), "#e49b36", "A (σx, τxy)");
    drawPoint(ctx, X(sy), Y(-txy), "#269d7c", "B (σy, -τxy)");

    drawPoint(
        ctx, X(normalStress), Y(shearStress),
        "#d14b58", "Selected plane"
    );

    drawPoint(ctx, X(average + radius), Y(0), "#2379c3", "σ1");
    drawPoint(ctx, X(average - radius), Y(0), "#2379c3", "σ2");

    ctx.fillStyle = "#59677b";
    ctx.fillText("Plane angle: " + formatNumber(theta) + "°", 15, height - 10);
}

function drawPoint(ctx, x, y, color, label) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "11px Arial";
    ctx.fillText(label, x + 7, y - 8);
}

/* 6. ROTATED STRESS ELEMENT */

function drawStressElement(normal, shear, angle) {
    const { ctx, width, height } = prepareCanvas("elementCanvas");

    const cx = width / 2;
    const cy = height / 2;
    const size = 90;
    const theta = degreesToRadians(angle);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(theta);

    ctx.strokeStyle = "#253b56";
    ctx.lineWidth = 2;
    ctx.strokeRect(-size / 2, -size / 2, size, size);

    const normalDirection = normal >= 0 ? 1 : -1;

    ctx.strokeStyle = normalDirection > 0 ? "#2379c3" : "#d14b58";
    ctx.fillStyle = ctx.strokeStyle;

    const normalLength = 35 + Math.min(Math.abs(normal) * 0.4, 45);

    drawArrow(ctx, 0, -size / 2, 0, -size / 2 - normalDirection * normalLength);
    drawArrow(ctx, 0, size / 2, 0, size / 2 + normalDirection * normalLength);
    drawArrow(ctx, -size / 2, 0, -size / 2 - normalDirection * normalLength, 0);
    drawArrow(ctx, size / 2, 0, size / 2 + normalDirection * normalLength, 0);

    const shearDirection = shear >= 0 ? 1 : -1;

    ctx.strokeStyle = "#e49b36";
    ctx.fillStyle = "#e49b36";

    const shearLength = 25 + Math.min(Math.abs(shear) * 0.4, 35);

    drawArrow(ctx, 0, -size / 2, shearDirection * shearLength, -size / 2);
    drawArrow(ctx, 0, size / 2, -shearDirection * shearLength, size / 2);
    drawArrow(ctx, -size / 2, 0, -size / 2, -shearDirection * shearLength);
    drawArrow(ctx, size / 2, 0, size / 2, shearDirection * shearLength);

    ctx.restore();

    ctx.fillStyle = "#2379c3";
    ctx.font = "12px Arial";
    ctx.fillText("Normal stress: " + formatNumber(normal) + " MPa", 15, 25);

    ctx.fillStyle = "#d18b24";
    ctx.fillText("Shear stress: " + formatNumber(shear) + " MPa", 15, 45);

    ctx.fillStyle = "#34445a";
    ctx.fillText("Element rotation: " + formatNumber(angle) + "°", 15, height - 15);
}

/* 7. DRAW ARROWS */

function drawArrow(ctx, x1, y1, x2, y2) {
    const headLength = 8;

    const angle = Math.atan2(y2 - y1, x2 - x1);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);

    ctx.lineTo(
        x2 - headLength * Math.cos(angle - Math.PI / 6),
        y2 - headLength * Math.sin(angle - Math.PI / 6)
    );

    ctx.moveTo(x2, y2);

    ctx.lineTo(
        x2 - headLength * Math.cos(angle + Math.PI / 6),
        y2 - headLength * Math.sin(angle + Math.PI / 6)
    );

    ctx.stroke();
}

/* 8. STRAIN ROSETTE ANALYSIS */

const rosetteType = document.getElementById("rosetteType");
const rosetteDescription = document.getElementById("rosetteDescription");

function updateRosetteDisplay() {
    if (rosetteType.value === "rectangular") {
        rosetteDescription.textContent =
            "Rectangular rosette: 0°, 45° and 90°.";
    } else {
        rosetteDescription.textContent =
            "Delta rosette: 0°, 60° and 120°.";
    }
}

rosetteType.addEventListener("change", updateRosetteDisplay);

function calculateStrain() {
    try {
        // Measured strains in microstrain
        const eA = getNumber("strainA");
        const eB = getNumber("strainB");
        const eC = getNumber("strainC");

        // Material properties
        const E = getNumber("youngModulus");
        const nu = getNumber("poissonRatio");

        if (E <= 0) {
            throw new Error("Young's modulus must be greater than zero.");
        }

        if (nu <= -1 || nu >= 0.5) {
            throw new Error("Poisson's ratio must be greater than -1 and less than 0.5.");
        }

        let ex, ey, gammaXY;

        // Rectangular rosette: 0°, 45°, 90°
        if (rosetteType.value === "rectangular") {
            ex = eA;
            ey = eC;
            gammaXY = 2 * eB - eA - eC;
        }

        // Delta rosette: 0°, 60°, 120°
        else {
            ex = eA;
            ey = (2 / 3) * (eB + eC) - (1 / 3) * eA;
            gammaXY = (2 / Math.sqrt(3)) * (eB - eC);
        }

        // Principal strains
        const averageStrain = (ex + ey) / 2;

        const strainRadius = Math.hypot(
            (ex - ey) / 2,
            gammaXY / 2
        );

        const epsilon1 = averageStrain + strainRadius;
        const epsilon2 = averageStrain - strainRadius;

        const strainAngle = normalizeAngle(
            0.5 * Math.atan2(gammaXY, ex - ey) * 180 / Math.PI
        );

        // Convert microstrain to dimensionless strain
        const exActual = ex * 1e-6;
        const eyActual = ey * 1e-6;
        const gammaActual = gammaXY * 1e-6;

        // Convert Young's modulus from GPa to MPa
        const modulusMPa = E * 1000;

        // Plane stress equations for isotropic linear elasticity
        const sigmaX = modulusMPa / (1 - nu * nu) *
            (exActual + nu * eyActual);

        const sigmaY = modulusMPa / (1 - nu * nu) *
            (eyActual + nu * exActual);

        const tauXY = modulusMPa / (2 * (1 + nu)) *
            gammaActual;

        // Principal stresses
        const averageStress = (sigmaX + sigmaY) / 2;

        const stressRadius = Math.hypot(
            (sigmaX - sigmaY) / 2,
            tauXY
        );

        const strainSigma1 = averageStress + stressRadius;
        const strainSigma2 = averageStress - stressRadius;

        // Display strain results in microstrain
        displayResult("epsilonX", ex, "με");
        displayResult("epsilonY", ey, "με");
        displayResult("gammaXY", gammaXY, "με");
        displayResult("epsilon1", epsilon1, "με");
        displayResult("epsilon2", epsilon2, "με");
        displayResult("strainAngle", strainAngle, "°");

        // Display principal stresses in MPa
        displayResult("strainSigma1", strainSigma1, "MPa");
        displayResult("strainSigma2", strainSigma2, "MPa");

        drawStrainDiagram(ex, ey, gammaXY);

        document.getElementById("strainPlaceholder").style.display = "none";

    } catch (error) {
        alert(error.message);
    }
}

/* 9. STRAIN MOHR'S CIRCLE */

function drawStrainDiagram(ex, ey, gammaXY) {
    const { ctx, width, height } = prepareCanvas("strainCanvas");

    const average = (ex + ey) / 2;
    const radius = Math.hypot(
        (ex - ey) / 2,
        gammaXY / 2
    );

    const maxValue = Math.max(
        Math.abs(ex),
        Math.abs(ey),
        Math.abs(gammaXY / 2),
        Math.abs(average) + radius,
        1
    );

    const scale = Math.min(
        (width - 110) / (2 * maxValue * 1.2),
        (height - 90) / (2 * maxValue * 1.2)
    );

    const centerX = width / 2;
    const centerY = height / 2;

    const X = value => centerX + value * scale;
    const Y = value => centerY - value * scale;

    // Axes
    ctx.strokeStyle = "#8392a6";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(35, centerY);
    ctx.lineTo(width - 20, centerY);
    ctx.moveTo(centerX, 15);
    ctx.lineTo(centerX, height - 25);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = "#34445a";
    ctx.font = "12px Arial";
    ctx.fillText("Normal strain ε (με)", width - 160, centerY - 12);
    ctx.fillText("Shear strain γ/2 (με)", centerX + 10, 18);

    // Circle
    ctx.beginPath();
    ctx.arc(X(average), Y(0), radius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = "#2379c3";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Centre
    ctx.fillStyle = "#172b45";
    ctx.beginPath();
    ctx.arc(X(average), Y(0), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("C", X(average) + 7, Y(0) - 8);

    // Original strain points
    drawPoint(ctx, X(ex), Y(gammaXY / 2), "#e49b36", "A");
    drawPoint(ctx, X(ey), Y(-gammaXY / 2), "#269d7c", "B");

    // Principal strain points
    drawPoint(ctx, X(average + radius), Y(0), "#2379c3", "ε1");
    drawPoint(ctx, X(average - radius), Y(0), "#2379c3", "ε2");

    ctx.fillStyle = "#59677b";
    ctx.fillText(
        "Principal strain circle",
        15,
        height - 10
    );
}

/* 10. CLEAR CANVAS */

function clearCanvas(id) {
    const canvas = document.getElementById(id);

    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* 11. CLEAR STRESS RESULTS */

function clearStressResults() {
    [
        "sigma1",
        "sigma2",
        "maxShear",
        "principalAngle",
        "secondPrincipalAngle",
        "normalStress",
        "shearStress"
    ].forEach(id => {
        document.getElementById(id).textContent = "--";
    });

    document.getElementById("mohrPlaceholder").style.display = "block";
    document.getElementById("elementPlaceholder").style.display = "block";

    clearCanvas("mohrCanvas");
    clearCanvas("elementCanvas");
}

/* 12. CLEAR STRAIN RESULTS */

function clearStrainResults() {
    [
        "epsilonX",
        "epsilonY",
        "gammaXY",
        "epsilon1",
        "epsilon2",
        "strainAngle",
        "strainSigma1",
        "strainSigma2"
    ].forEach(id => {
        document.getElementById(id).textContent = "--";
    });

    document.getElementById("strainPlaceholder").style.display = "block";
    clearCanvas("strainCanvas");
}

/* 13. BUTTON EVENTS */

// Calculate stress
document.getElementById("stressCalculate")
    .addEventListener("click", calculateStress);

// Reset stress
document.getElementById("stressReset")
    .addEventListener("click", () => {
        document.getElementById("sigmaX").value = 80;
        document.getElementById("sigmaY").value = 40;
        document.getElementById("tauXY").value = 30;
        document.getElementById("planeAngle").value = 30;

        clearStressResults();
    });

// Calculate strain
document.getElementById("strainCalculate")
    .addEventListener("click", calculateStrain);

// Reset strain
document.getElementById("strainReset")
    .addEventListener("click", () => {
        document.getElementById("strainA").value = 500;
        document.getElementById("strainB").value = 300;
        document.getElementById("strainC").value = 100;
        document.getElementById("youngModulus").value = 200;
        document.getElementById("poissonRatio").value = 0.3;

        rosetteType.value = "rectangular";

        updateRosetteDisplay();
        clearStrainResults();
    });

/* 14. INITIALIZE APPLICATION */

updateRosetteDisplay();

console.log("StressLab initialized successfully.");