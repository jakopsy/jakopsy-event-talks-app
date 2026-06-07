
const express = require('express');
const path = require('path');

const talksData = [
    {
        title: "Introduction to Serverless Architectures",
        speakers: ["Alice Johnson"],
        category: ["Cloud", "Backend"],
        description: "An overview of serverless computing, its benefits, and common use cases.",
        duration: 60 // minutes
    },
    {
        title: "Modern Frontend Frameworks: A Deep Dive into React Hooks",
        speakers: ["Bob Williams", "Carol Davis"],
        category: ["Frontend", "JavaScript"],
        description: "Explore the power of React Hooks for building efficient and reusable UI components.",
        duration: 60
    },
    {
        title: "Data Visualization with D3.js and WebGL",
        speakers: ["David Lee"],
        category: ["Data Visualization", "Frontend"],
        description: "Learn how to create stunning and interactive data visualizations using D3.js and WebGL.",
        duration: 60
    },
    {
        title: "Securing Your Node.js Applications",
        speakers: ["Eve Martinez"],
        category: ["Backend", "Security"],
        description: "Best practices and common pitfalls in securing Node.js applications against various threats.",
        duration: 60
    },
    {
        title: "Containerization with Docker and Kubernetes",
        speakers: ["Frank White", "Grace Green"],
        category: ["DevOps", "Cloud"],
        description: "Understand the fundamentals of Docker and Kubernetes for deploying scalable applications.",
        duration: 60
    },
    {
        title: "Machine Learning in the Browser with TensorFlow.js",
        speakers: ["Hannah Black"],
        category: ["AI", "JavaScript"],
        description: "Bring machine learning models directly to the browser with TensorFlow.js for interactive experiences.",
        duration: 60
    }
];

function generateSchedule(talks, eventStartTime = "10:00", talkDuration = 60, transitionDuration = 10, lunchDuration = 60, lunchAfterTalkIndex = 3) {
    let currentTime = new Date(`2000/01/01 ${eventStartTime}`);
    const schedule = [];
    let talkIndex = 0;

    function formatTime(date) {
        return date.toTimeString().substring(0, 5);
    }

    for (let i = 0; i < talks.length + 1; i++) { // +1 for lunch slot
        if (i === lunchAfterTalkIndex) {
            // Add lunch break
            const lunchStartTime = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + lunchDuration);
            const lunchEndTime = new Date(currentTime);
            schedule.push({
                type: "break",
                title: "Lunch Break",
                startTime: formatTime(lunchStartTime),
                endTime: formatTime(lunchEndTime),
                duration: lunchDuration
            });

            // Add transition after lunch
            currentTime.setMinutes(currentTime.getMinutes() + transitionDuration);
        }

        if (talkIndex < talks.length) {
            const talk = talks[talkIndex];
            const startTime = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
            const endTime = new Date(currentTime);

            schedule.push({
                type: "talk",
                ...talk,
                startTime: formatTime(startTime),
                endTime: formatTime(endTime)
            });

            // Add transition after talk, unless it's the last talk
            if (talkIndex < talks.length - 1) {
                currentTime.setMinutes(currentTime.getMinutes() + transitionDuration);
            }
            talkIndex++;
        }
    }
    return schedule;
}

const eventSchedule = generateSchedule(talksData);

const app = express();
const port = 3000;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname, '.')));

// API endpoint to serve the schedule
app.get('/api/schedule', (req, res) => {
    res.json(eventSchedule);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Open http://localhost:${port}/index.html in your browser`);
});

