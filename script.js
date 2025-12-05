document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('quoteForm');
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const totalDurationInput = document.getElementById('totalDuration');
    const clearLink = document.getElementById('clearForm');

    // --- Date Calculation Logic ---
    function calculateDuration() {
        const start = new Date(startDateInput.value);
        const end = new Date(endDateInput.value);

        // Check if both dates are valid
        if (startDateInput.value && endDateInput.value && !isNaN(start) && !isNaN(end)) {
            // Difference in time
            const diffTime = end - start;
            // Difference in days (divide by 1000 * 60 * 60 * 24)
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            // Logic: If pickup and dropoff same day, maybe count as 1 day? 
            // Usually standard logic is days inclusive or difference. 
            // We'll trust straight difference for now, but ensure at least 1 day if >=0.
            if (diffDays >= 0) {
                // Often rental is calculated as days spanned. Let's do difference + 1 maybe?
                // Or exact 24h chunks?
                // Let's stick to simple day difference. If same day, maybe 1?
                // User asked for "Total Duration (Days)".
                // Let's default to (End - Start) if > 0. If 0 (same day), assume 1 day minimum charge.
                totalDurationInput.value = diffDays === 0 ? 1 : diffDays;
            } else {
                totalDurationInput.value = ''; // Invalid range
            }
        } else {
            totalDurationInput.value = '';
        }
    }

    startDateInput.addEventListener('change', calculateDuration);
    endDateInput.addEventListener('change', calculateDuration);

    // --- Form Submission to WhatsApp ---
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Gather Values
        const clientName = document.getElementById('clientName').value.trim();
        const clientContact = document.getElementById('clientContact').value.trim();
        const service = document.getElementById('service').value.trim();
        const driveType = document.getElementById('driveType').value;
        const areaService = document.getElementById('areaOfService').value.trim();
        const start = document.getElementById('startDate').value;
        const end = document.getElementById('endDate').value;
        const duration = document.getElementById('totalDuration').value;
        const rate = document.getElementById('ratePerDay').value.trim();
        const notes = document.getElementById('notes').value.trim();

        // Build Message with clear formatting
        // Using %0A for new lines
        let message = `*NEW QUOTATION REQUEST*`;
        message += `\n-------------------------`;
        message += `\n*Client:* ${clientName}`;
        message += `\n*Contact:* ${clientContact}`;
        message += `\n-------------------------`;
        message += `\n*Service:* ${service}`;
        message += `\n*Drive Type:* ${driveType}`;
        if (rate) message += `\n*Rate:* ${rate}`;
        message += `\n-------------------------`;
        message += `\n*Area of Service:* ${areaService}`;
        message += `\n*Dates:* ${start} to ${end}`;
        message += `\n*Duration:* ${duration} Days`;

        if (notes) {
            message += `\n-------------------------`;
            message += `\n*Notes:* \n${notes}`;
        }

        // Encode for URL
        const encodedMessage = encodeURIComponent(message);

        // Destination Number
        const phone = "254714534349";

        // Open WhatsApp
        // Use https://wa.me/NUMBER?text=MESSAGE
        const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;

        window.open(whatsappURL, '_blank');
    });

    // --- Clear Form ---
    clearLink.addEventListener('click', function (e) {
        e.preventDefault();
        if (confirm('Are you sure you want to clear the form?')) {
            form.reset();
            totalDurationInput.value = '';
        }
    });

});
