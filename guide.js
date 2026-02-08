let currentSport = '';

function selectSport(sport) {
    currentSport = sport;
    document.getElementById('step-1').classList.remove('active');
    document.getElementById('step-2').classList.add('active');
}

function restartGuide() {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById('step-1').classList.add('active');
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
}

function calculateGear() {
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);

    if (!height || !weight) {
        alert("Bitte gib Größe und Gewicht ein!");
        return;
    }

    let recommendation = "";
    let size = "";
    let gearList = "";

    // LOGIC
    if (currentSport === 'boxen') {
        // Boxing Glove Logic (approximate)
        let oz = "10oz";
        if (weight > 50) oz = "12oz";
        if (weight > 65) oz = "14oz";
        if (weight > 80) oz = "16oz";

        recommendation = `Du brauchst <strong>${oz} Boxhandschuhe</strong> für das Training.`;
        gearList = "Boxhandschuhe, Bandagen, Mundschutz";
    }
    else if (currentSport === 'bjj') {
        // BJJ Gi Logic
        let giSize = "A1";
        if (height < 170 && weight < 65) giSize = "A1";
        else if (height < 180 && weight < 80) giSize = "A2";
        else if (height < 190 && weight < 95) giSize = "A3";
        else giSize = "A4";

        recommendation = `Deine Gi-Größe ist ca. <strong>${giSize}</strong>.`;
        gearList = "BJJ Gi, Gürtel (Weißgurt), Zahnschutz";
    }
    else if (currentSport === 'kickboxen') {
        // Kickboxing Logic (Gloves + Shin Guards)
        let oz = "10oz";
        if (weight > 50) oz = "12oz";
        if (weight > 65) oz = "14oz";
        if (weight > 80) oz = "16oz";

        let shinSize = "M";
        if (height < 170) shinSize = "S";
        else if (height < 185) shinSize = "M";
        else shinSize = "L/XL";

        recommendation = `Du brauchst <strong>${oz} Handschuhe</strong> und <strong>Größe ${shinSize}</strong> Schienbeinschoner.`;
        gearList = "Boxhandschuhe, Schienbeinschoner, Mundschutz, Bandagen";
    }
    else if (currentSport === 'mma') {
        // MMA Logic (Clothing Size)
        let clothesSize = "M";
        if (weight < 70) clothesSize = "S";
        else if (weight < 85) clothesSize = "M";
        else if (weight < 100) clothesSize = "L";
        else clothesSize = "XL";

        recommendation = `Rashguards & Shorts in Größe <strong>${clothesSize}</strong>.`;
        gearList = "MMA Handschuhe (4oz), Schienbeinschoner, Rashguard, Shorts";
    }

    // Render result
    const html = `
        <p style="font-size: 1.5rem; color: white;">${recommendation}</p>
        <div style="border-top: 1px solid #555; margin: 20px 0; padding-top: 20px;">
            <p style="color: #ccc; margin-bottom: 5px;">Dein Starter-Pack:</p>
            <h3 style="color: #39FF14; font-size: 2rem; margin: 0;">${gearList}</h3>
        </div>
    `;

    document.getElementById('result-content').innerHTML = html;

    document.getElementById('step-2').classList.remove('active');
    document.getElementById('step-3').classList.add('active');
}
