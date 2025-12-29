localStorage.clear()

const employees = [
    {
        "id": 1,
        "username": "employee1",
        "email": "employee1@example.com",
        "password": "12345",
        "taskCount": {
            "total": 3,
            "active": 1,
            "failed": 1,
            "newTask": 1,
            "completed": 0
        },
        "tasks": [
            {
                "taskTitle": "Task 1A",
                "taskDescription": "Complete the monthly report",
                "category": "Report",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-01"
            },
            {
                "taskTitle": "Task 1B",
                "taskDescription": "Attend team meeting",
                "category": "Meeting",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-05"
            },
            {
                "taskTitle": "Task 1C",
                "taskDescription": "Fix bug in user login",
                "category": "Development",
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskDate": "2025-03-07"
            }
        ]
    },
    {
        "id": 2,
        "username": "employee2",
        "email": "employee2@example.com",
        "password": "12345",
        "taskCount": {
            "total": 2,
            "active": 1,
            "failed": 0,
            "newTask": 1,
            "completed": 0
        },
        "tasks": [
            {
                "taskTitle": "Task 2A",
                "taskDescription": "Prepare quarterly presentation",
                "category": "Presentation",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-02"
            },
            {
                "taskTitle": "Task 2B",
                "taskDescription": "Analyze data trends",
                "category": "Analysis",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-04"
            }
        ]
    },
    {
        "id": 3,
        "username": "employee3",
        "email": "employee3@example.com",
        "password": "12345",
        "taskCount": {
            "total": 3,
            "active": 1,
            "failed": 0,
            "newTask": 1,
            "completed": 1
        },
        "tasks": [
            {
                "taskTitle": "Task 3A",
                "taskDescription": "Update the company website",
                "category": "Web Development",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-01"
            },
            {
                "taskTitle": "Task 3B",
                "taskDescription": "Create user guide",
                "category": "Documentation",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-03"
            },
            {
                "taskTitle": "Task 3C",
                "taskDescription": "Client meeting to discuss project updates",
                "category": "Meeting",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskDate": "2025-03-06"
            }
        ]
    },
    {
        "id": 4,
        "username": "employee4",
        "email": "employee4@example.com",
        "password": "12345",
        "taskCount": {
            "total": 3,
            "active": 1,
            "failed": 0,
            "newTask": 1,
            "completed": 1
        },
        "tasks": [
            {
                "taskTitle": "Task 4A",
                "taskDescription": "Test new app features",
                "category": "Quality Assurance",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-02"
            },
            {
                "taskTitle": "Task 4B",
                "taskDescription": "Fix the bug in the app",
                "category": "Development",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskDate": "2025-03-05"
            },
            {
                "taskTitle": "Task 4C",
                "taskDescription": "Review code for the new feature",
                "category": "Development",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-06"
            }
        ]
    },
    {
        "id": 5,
        "username": "employee5",
        "email": "employee5@example.com",
        "password": "12345",
        "taskCount": {
            "total": 2,
            "active": 1,
            "failed": 0,
            "newTask": 1,
            "completed": 0
        },
        "tasks": [
            {
                "taskTitle": "Task 5A",
                "taskDescription": "Design marketing campaign",
                "category": "Marketing",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-03"
            },
            {
                "taskTitle": "Task 5B",
                "taskDescription": "Write blog post on latest trends",
                "category": "Content",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskDate": "2025-03-04"
            }
        ]
    }
];



const admin = [
    {
      "id": 1,
      "username": "admin",
      "email": "admin@example.com",
      "password": "12345"
    }
];



 export const setLocalStorage = ()=>{
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
 }

 export const getLocalStorage = ()=>{

    const employees = JSON.parse(localStorage.getItem('employees'));
    // console.log(JSON.parse(data));
    const admin = JSON.parse(localStorage.getItem('admin'));

    return {employees, admin};
 }
  