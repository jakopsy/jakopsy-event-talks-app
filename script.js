document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const categorySearchInput = document.getElementById('category-search');
    let allScheduleData = []; // To store the original fetched data

    // Function to fetch schedule data from the backend
    async function fetchSchedule() {
        try {
            const response = await fetch('/api/schedule');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allScheduleData = await response.json();
            renderSchedule(allScheduleData);
        } catch (error) {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = '<p>Failed to load schedule. Please try again later.</p>';
        }
    }

    // Function to render the schedule
    function renderSchedule(scheduleToRender) {
        scheduleContainer.innerHTML = ''; // Clear previous schedule
        scheduleToRender.forEach(item => {
            const card = document.createElement('div');
            let content = '';

            if (item.type === 'talk') {
                card.classList.add('talk-card');
                content = `
                    <div class="time-slot">${item.startTime} - ${item.endTime}</div>
                    <h3 class="talk-title">${item.title}</h3>
                    <p class="talk-speakers">Speakers: ${item.speakers.join(', ')}</p>
                    <p class="talk-category">Categories: ${item.category.join(', ')}</p>
                    <p class="talk-description">${item.description}</p>
                `;
            } else if (item.type === 'break') {
                card.classList.add('break-card');
                content = `
                    <div class="time-slot">${item.startTime} - ${item.endTime}</div>
                    <h3 class="talk-title">${item.title}</h3>
                `;
            }
            card.innerHTML = content;
            scheduleContainer.appendChild(card);
        });
    }

    // Function to filter schedule based on search input
    categorySearchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase().trim();
        if (!searchTerm) {
            renderSchedule(allScheduleData); // Show all if search term is empty
            return;
        }

        const filteredSchedule = allScheduleData.map(item => {
            if (item.type === 'talk') {
                // Check if any category matches the search term
                const matches = item.category.some(cat => cat.toLowerCase().includes(searchTerm));
                return matches ? item : { ...item,
                    hidden: true
                }; // Mark as hidden if no match
            }
            return item; // Always show breaks
        });

        // Filter out explicitly hidden items before rendering
        const finalRender = filteredSchedule.filter(item => !item.hidden);
        renderSchedule(finalRender);
    });

    // Initial fetch and render of the schedule
    fetchSchedule();
});
