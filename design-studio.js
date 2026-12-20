
"use strict";

/* =========================================
   MUSHTAR CONTRACTING
   HOME DESIGN STUDIO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const plotSize = document.getElementById("plotSize");
    const customPlotWrap = document.getElementById("customPlotWrap");
    const customPlot = document.getElementById("customPlot");

    const floors = document.getElementById("floors");
    const buildingStyle = document.getElementById("buildingStyle");

    const bedrooms = document.getElementById("bedrooms");
    const bathrooms = document.getElementById("bathrooms");
    const kitchens = document.getElementById("kitchens");
    const lounges = document.getElementById("lounges");
    const drawingRooms = document.getElementById("drawingRooms");
    const guestRooms = document.getElementById("guestRooms");
    const servantRooms = document.getElementById("servantRooms");
    const stores = document.getElementById("stores");

    const parking = document.getElementById("parking");
    const staircase = document.getElementById("staircase");
    const interiorStyle = document.getElementById("interiorStyle");
    const specialRequirements = document.getElementById("specialRequirements");

    const generateDesignBtn = document.getElementById("generateDesignBtn");
    const generateNote = document.getElementById("generateNote");

    const floorSelector = document.getElementById("floorSelector");
    const regenerateFloorBtn = document.getElementById("regenerateFloorBtn");

    const previewStatus = document.getElementById("previewStatus");
    const emptyPreview = document.getElementById("emptyPreview");
    const designOutput = document.getElementById("designOutput");

    const saveDesignBtn = document.getElementById("saveDesignBtn");
    const getCostBtn = document.getElementById("getCostBtn");

    const summaryPlot = document.getElementById("summaryPlot");
    const summaryFloors = document.getElementById("summaryFloors");
    const summaryStyle = document.getElementById("summaryStyle");
    const summaryBedrooms = document.getElementById("summaryBedrooms");

    const previewTabs = document.querySelectorAll(".preview-tab");

    // CURRENT STATE
    let currentView = "floor";
    let selectedFloor = 0;
    let designGenerated = false;


    /* =========================================
       HELPERS
    ========================================= */

    function getFloorName(index) {
        if (index === 0) return "Ground Floor";
        if (index === 1) return "First Floor";
        if (index === 2) return "Second Floor";
        if (index === 3) return "Third Floor";

        return `Floor ${index}`;
    }

    function getFloorsText(value) {
        const count = Number(value);

        if (count === 1) return "Ground Floor";
        if (count === 2) return "Ground + 1";
        if (count === 3) return "Ground + 2";
        if (count === 4) return "Ground + 3";

        return `${count} Floors`;
    }

    function getPlotValue() {
        if (plotSize.value === "other") {
            return Number(customPlot.value);
        }

        return Number(plotSize.value);
    }

    function getPlotText() {
        if (plotSize.value === "other") {
            const value = getPlotValue();

            return value > 0
                ? `${value} Sq. Yards`
                : "Custom Plot Size";
        }

        return `${plotSize.value} Sq. Yards`;
    }

    function getRoomValue(element) {
        return Math.max(0, Number(element.value) || 0);
    }

    function updateStatus(message, color = "#c49a45") {
        previewStatus.innerHTML = `
            <i class="fas fa-circle"></i>
            ${message}
        `;

        previewStatus.style.color = color;

        const icon = previewStatus.querySelector("i");

        if (icon) {
            icon.style.color = color;
        }
    }


    /* =========================================
       PROPERTY CONFIGURATION
    ========================================= */

    function updateCustomPlot() {
        const isCustom = plotSize.value === "other";

        customPlotWrap.hidden = !isCustom;

        if (isCustom) {
            customPlot.focus();
        }

        updateSummary();
    }

    function updateFloorOptions() {
        const count = Number(floors.value);

        const currentValue = Math.min(
            Number(floorSelector.value) || 0,
            count - 1
        );

        floorSelector.innerHTML = "";

        for (let i = 0; i < count; i++) {
            const option = document.createElement("option");

            option.value = i;
            option.textContent = getFloorName(i);

            floorSelector.appendChild(option);
        }

        floorSelector.value = currentValue;
        selectedFloor = currentValue;
    }


    /* =========================================
       LIVE PROJECT SUMMARY
    ========================================= */

    function updateSummary() {

        summaryPlot.textContent = getPlotText();

        summaryFloors.textContent = getFloorsText(
            floors.value
        );

        summaryStyle.textContent =
            buildingStyle.options[
                buildingStyle.selectedIndex
            ].text;

        summaryBedrooms.textContent =
            getRoomValue(bedrooms);

    }


    /* =========================================
       GET PROJECT CONFIGURATION
    ========================================= */

    function getDesignData() {

        return {
            project: "Mushtar Contracting Home Design",

            property: {
                plotSize: getPlotValue(),
                plotUnit: "Square Yards",
                floors: Number(floors.value),
                buildingStyle: buildingStyle.value
            },

            rooms: {
                bedrooms: getRoomValue(bedrooms),
                bathrooms: getRoomValue(bathrooms),
                kitchens: getRoomValue(kitchens),
                lounges: getRoomValue(lounges),
                drawingRooms: getRoomValue(drawingRooms),
                guestRooms: getRoomValue(guestRooms),
                servantRooms: getRoomValue(servantRooms),
                stores: getRoomValue(stores)
            },

            preferences: {
                parking: parking.value,
                staircase: staircase.value,
                interiorStyle: interiorStyle.value,
                additionalRequirements:
                    specialRequirements.value.trim()
            },

            selectedFloor: selectedFloor,
            selectedView: currentView,

            updatedAt: new Date().toISOString()
        };
    }


    /* =========================================
       VALIDATION
    ========================================= */

    function validateDesign() {

        const plot = getPlotValue();

        if (!plotSize.value) {
            alert("Please select your plot size.");
            return false;
        }

        if (!Number.isFinite(plot) || plot <= 0) {
            alert("Please enter a valid plot size.");
            customPlot.focus();
            return false;
        }

        const roomInputs = [
            bedrooms,
            bathrooms,
            kitchens,
            lounges,
            drawingRooms,
            guestRooms,
            servantRooms,
            stores
        ];

        for (const input of roomInputs) {

            const value = Number(input.value);

            if (
                input.value === "" ||
                !Number.isFinite(value) ||
                value < 0 ||
                value > Number(input.max)
            ) {
                alert("Please enter valid room quantities.");
                input.focus();
                return false;
            }
        }

        return true;
    }


    /* =========================================
       DESIGN GENERATION
    ========================================= */

    function generateDesign() {

        if (!validateDesign()) {
            return;
        }

        const data = getDesignData();

        /*
          REAL AI GENERATION WILL BE CONNECTED
          THROUGH A SECURE BACKEND API.

          Do not put private API keys here.
        */

        console.log(
            "Design configuration:",
            data
        );

        updateStatus("Configuration Ready");

        generateNote.textContent =
            "Your configuration is ready. AI generation requires backend integration.";

        alert(
            "Your home design requirements are ready!\n\n" +
            "Plot: " + getPlotText() + "\n" +
            "Floors: " + getFloorsText(floors.value) + "\n" +
            "Bedrooms: " + getRoomValue(bedrooms) + "\n\n" +
            "AI floor-plan generation will become available after connecting the secure AI backend."
        );
    }


    /* =========================================
       FLOOR SELECTION
    ========================================= */

    function changeFloor() {

        selectedFloor = Number(floorSelector.value);

        if (designGenerated) {
            updateStatus(
                getFloorName(selectedFloor) + " Selected"
            );
        }
    }


    /* =========================================
       REGENERATE FLOOR
    ========================================= */

    function regenerateFloor() {

        if (!validateDesign()) {
            return;
        }

        alert(
            getFloorName(selectedFloor) +
            " regeneration will be available after connecting the AI design backend.\n\n" +
            "Your other floor selections will remain unchanged."
        );
    }


    /* =========================================
       PREVIEW TABS
    ========================================= */

    function changeView(view) {

        currentView = view;

        previewTabs.forEach(tab => {

            const isActive =
                tab.dataset.view === view;

            tab.classList.toggle(
                "active",
                isActive
            );

        });

        if (view === "floor") {
            updateStatus("Floor Plan View");
        }

        if (view === "interior") {
            updateStatus("Interior View");
        }

        if (view === "exterior") {
            updateStatus("Exterior View");
        }

        if (view === "3d") {
            updateStatus("3D Viewer Pending");
        }

    }


    /* =========================================
       SAVE DESIGN
    ========================================= */

    function saveDesign() {

        if (!validateDesign()) {
            return;
        }

        const data = getDesignData();

        try {

            localStorage.setItem(
                "mushtarHomeDesign",
                JSON.stringify(data)
            );

            alert(
                "Your design configuration has been saved in this browser."
            );

        } catch (error) {

            console.error(
                "Save error:",
                error
            );

            alert(
                "Unable to save your design in this browser."
            );

        }

    }


    /* =========================================
       COST ESTIMATE CONNECTION
    ========================================= */

    function goToEstimator() {

        if (!validateDesign()) {
            return;
        }

        const data = getDesignData();

        try {

            sessionStorage.setItem(
                "mushtarDesignForEstimate",
                JSON.stringify(data)
            );

        } catch (error) {

            console.error(
                "Unable to transfer design data:",
                error
            );

        }

        window.location.href = "estimate.html";

    }


    /* =========================================
       PREVIEW CONTROLS
    ========================================= */

    function previewNotReady() {

        alert(
            "Interactive zoom and 3D controls will be available after the actual design viewer is integrated."
        );

    }

    document.getElementById("zoomInBtn")
        .addEventListener("click", previewNotReady);

    document.getElementById("zoomOutBtn")
        .addEventListener("click", previewNotReady);

    document.getElementById("resetViewBtn")
        .addEventListener("click", previewNotReady);

    document.getElementById("topViewBtn")
        .addEventListener("click", previewNotReady);


    /* =========================================
       EVENT LISTENERS
    ========================================= */

    plotSize.addEventListener(
        "change",
        updateCustomPlot
    );

    customPlot.addEventListener(
        "input",
        updateSummary
    );

    floors.addEventListener("change", () => {

        updateFloorOptions();
        updateSummary();

    });

    buildingStyle.addEventListener(
        "change",
        updateSummary
    );

    bedrooms.addEventListener(
        "input",
        updateSummary
    );

    generateDesignBtn.addEventListener(
        "click",
        generateDesign
    );

    floorSelector.addEventListener(
        "change",
        changeFloor
    );

    regenerateFloorBtn.addEventListener(
        "click",
        regenerateFloor
    );

    previewTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            changeView(tab.dataset.view);

        });

    });

    saveDesignBtn.addEventListener(
        "click",
        saveDesign
    );

    getCostBtn.addEventListener(
        "click",
        goToEstimator
    );


    /* =========================================
       INITIALIZATION
    ========================================= */

    updateFloorOptions();
    updateCustomPlot();
    updateSummary();

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

});
