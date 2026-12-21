const projects = [
    {
        title: "Fusion Hackathon",
        date: "Hackathon",
        description: "Participated in a team hackathon and worked from problem to prototype.",
        objective: "To learn how teams develop solutions under a deadline.",
        stages: [
            "Understand the problem statement with the team.",
            "Plan the solution and divide responsibilities.",
            "Build and test the prototype.",
            "Present the idea and explain the solution."
        ],
        skills: ["Teamwork", "Problem Solving", "Time Management", "Presentation"],
        outcome: "Gained practical experience in teamwork and problem solving."
    },
    {
        title: "Machine Learning Using Python",
        date: "17 Nov 2026",
        description: "Learned the machine learning workflow using Python.",
        objective: "Understand how machine learning models are developed.",
        stages: [
            "Prepare and clean the data.",
            "Choose a suitable machine learning model.",
            "Train and evaluate the model.",
            "Study overfitting and model improvement."
        ],
        skills: ["Python", "Machine Learning", "Data Preparation"],
        outcome: "Completed the Simplilearn SkillUp course."
    },
    {
        title: "AWS Cloud Practitioner Essentials",
        date: "19 Nov 2026",
        description: "Learned cloud computing and basic AWS services.",
        objective: "Build a foundation in cloud computing.",
        stages: [
            "Learn cloud computing concepts.",
            "Study AWS compute, storage and database services.",
            "Understand cloud security and pricing."
        ],
        skills: ["AWS", "Cloud Computing", "Cloud Security"],
        outcome: "Completed the AWS Training and Certification course."
    },
    {
        title: "Salesforce Administrator & App Builder",
        date: "15 Dec 2026",
        description: "Learned Salesforce administration and app building.",
        objective: "Understand business platform administration.",
        stages: [
            "Learn objects, fields and records.",
            "Study users and security settings.",
            "Learn app creation and workflows."
        ],
        skills: ["Salesforce", "App Building", "Data Modelling"],
        outcome: "Completed the Simplilearn SkillUp course."
    },
    {
        title: "MATLAB Onramp",
        date: "12 Nov 2026",
        description: "Completed the MathWorks MATLAB starter course.",
        objective: "Learn the fundamentals of MATLAB.",
        stages: [
            "Practise commands, variables and matrices.",
            "Learn plotting and data handling.",
            "Create basic MATLAB scripts."
        ],
        skills: ["MATLAB", "Numerical Computing", "Data Plotting"],
        outcome: "Achieved 100% course completion."
    },
    {
        title: "NSS Rural Outreach and Community Empowerment",
        date: "19 Aug – 8 Sep 2026",
        description: "Participated in the NSS community programme at KPRIET.",
        objective: "Take part in community outreach activities.",
        stages: [
            "Understand the programme objectives.",
            "Participate in volunteer activities.",
            "Reflect on community development."
        ],
        skills: ["Community Service", "Teamwork", "Communication"],
        outcome: "Completed the NSS programme."
    }
];

const logList = document.getElementById("logList");
const modal = document.getElementById("modal");

// Display project entries
projects.forEach((project, index) => {
    const li = document.createElement("li");

    const button = document.createElement("button");
    button.className = "entry";
    button.type = "button";

    const date = document.createElement("small");
    date.textContent = project.date;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const open = document.createElement("span");
    open.className = "open";
    open.textContent = "Read how it was developed →";

    button.append(date, title, description, open);

    button.addEventListener("click", () => {
        showProject(index);
    });

    li.appendChild(button);
    logList.appendChild(li);
});

// Display selected project
function showProject(index) {
    const project = projects[index];

    document.getElementById("modalTitle").textContent =
        project.title;

    const body = document.getElementById("modalBody");
    body.replaceChildren();

    function addSection(heading, content) {
        const h3 = document.createElement("h3");
        h3.textContent = heading;
        body.appendChild(h3);

        if (Array.isArray(content)) {
            const list = document.createElement("ul");

            content.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                list.appendChild(li);
            });

            body.appendChild(list);
        } else {
            const p = document.createElement("p");
            p.textContent = content;
            body.appendChild(p);
        }
    }

    addSection("Objective", project.objective);
    addSection("How It Developed", project.stages);
    addSection("Skills Used", project.skills);
    addSection("Outcome", project.outcome);

    modal.style.display = "block";
}

// Close popup
document.getElementById("closeBtn").addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});