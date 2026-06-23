// The Optimized Baseline Variables
const CURRENT_FLAT_RATE = 0.012; // 1.2%
const PROPOSED_BUILDING_RATE = 0.0035; // 0.35%
const PROPOSED_LAND_RATE = 0.035; // 3.5%
const LFUF_RATE = 20; // $20 per linear meter

function calculate() {
    // 1. Pull the user's inputs
    const total = parseFloat(document.getElementById('total').value) || 0;
    const building = parseFloat(document.getElementById('building').value) || 0;
    const frontage = parseFloat(document.getElementById('frontage').value) || 0;

    // 2. The Core LVT & Frontage Logic
    const land = total - building;
    const currentTax = total * CURRENT_FLAT_RATE;
    const proposedTax = (building * PROPOSED_BUILDING_RATE) + (land * PROPOSED_LAND_RATE) + (frontage * LFUF_RATE);

    // 3. The Net Outcome
    const netChange = proposedTax - currentTax;
    
    // 4. Update the UI
    const resultDiv = document.getElementById('netChangeResult');
    
    if (netChange > 0) {
        resultDiv.innerText = `+ $${netChange.toFixed(2)} (Penalty)`;
        resultDiv.className = 'penalty';
    } else if (netChange < 0) {
        resultDiv.innerText = `- $${Math.abs(netChange).toFixed(2)} (Savings)`;
        resultDiv.className = 'savings';
    } else {
        resultDiv.innerText = `Revenue Neutral ($0.00)`;
        resultDiv.className = 'neutral';
    }
}

// Initialize on page load to show the 75/25 baseline
calculate();