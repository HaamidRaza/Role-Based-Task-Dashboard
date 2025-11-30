const employees = [
  {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    password: "Pass1234",
    taskCounts: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare monthly report",
        description: "Compile financial data for the monthly performance report.",
        date: "2025-07-10",
        category: "Reporting"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Team meeting",
        description: "Weekly sync with the marketing team.",
        date: "2025-07-07",
        category: "Meetings"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Client feedback update",
        description: "Implement changes based on client feedback.",
        date: "2025-07-05",
        category: "Client Work"
      }
    ]
  },
  {
    id: 2,
    name: "Bob",
    email: "bob.smith@example.com",
    password: "Hello2024",
    taskCounts: {
      total: 4,
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Update software modules",
        description: "Refactor outdated code in internal tools.",
        date: "2025-07-11",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Bug fix sprint",
        description: "Resolved 5 high-priority bugs from the backlog.",
        date: "2025-07-08",
        category: "Maintenance"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "System monitoring setup",
        description: "Configure monitoring dashboard for server uptime.",
        date: "2025-07-06",
        category: "DevOps"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "API documentation",
        description: "Write and publish API reference documentation.",
        date: "2025-07-04",
        category: "Documentation"
      }
    ]
  },
  {
    id: 3,
    name: "Carla",
    email: "carla.brown@example.com",
    password: "123",
    taskCounts: {
      total: 3,
      active: 1,
      newTask: 0,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Design landing page",
        description: "Create wireframes and visual design for new product page.",
        date: "2025-07-11",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Brand review",
        description: "Review visual consistency across all marketing materials.",
        date: "2025-07-09",
        category: "Branding"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "User feedback research",
        description: "Collect and analyze design feedback from user interviews.",
        date: "2025-07-06",
        category: "Research"
      }
    ]
  },
  {
    id: 4,
    name: "David",
    email: "david.c@example.com",
    password: "Simple456",
    taskCounts: {
      total: 4,
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Organize team retreat",
        description: "Plan logistics and schedule for quarterly team retreat.",
        date: "2025-07-10",
        category: "HR"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Policy document update",
        description: "Revise internal employee conduct policy.",
        date: "2025-07-08",
        category: "Compliance"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Candidate interviews",
        description: "Conduct final round interviews for frontend developer.",
        date: "2025-07-05",
        category: "Recruitment"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Salary benchmarking",
        description: "Research compensation trends for engineering roles.",
        date: "2025-07-11",
        category: "Research"
      }
    ]
  },
  {
    id: 5,
    name: "Eva",
    email: "eva.miller@example.com",
    password: "EasyPass1",
    taskCounts: {
      total: 5,
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Content calendar",
        description: "Plan content for the next 2 weeks of social media.",
        date: "2025-07-11",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Newsletter issue #12",
        description: "Write and send this week's newsletter to subscribers.",
        date: "2025-07-09",
        category: "Email Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Ad campaign draft",
        description: "Create draft for new product launch ads.",
        date: "2025-07-06",
        category: "Advertising"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Webinar coordination",
        description: "Coordinate with speakers and finalize the schedule.",
        date: "2025-07-05",
        category: "Events"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "SEO optimization",
        description: "Update blog posts for better search engine visibility.",
        date: "2025-07-11",
        category: "SEO"
      }
    ]
  }
];



const admin = [{
  "id": 1,
  "name": "Admin",
  "email": "admin@me.com",
  "password": "123",
  "role": "admin"
}
]

export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees),
    localStorage.setItem('admin',JSON.stringify(admin))

)

}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin};
  }