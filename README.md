\# Job Portal Management System



A full-stack Job Portal application developed using \*\*React.js, Spring Boot, Spring Security, JWT Authentication, and MySQL\*\*.



The platform connects job seekers and employers while providing administrators with tools to manage users, jobs, and applications.



\## Features



\### Admin

\- Admin login and dashboard

\- View dashboard statistics

\- Manage users

\- Manage job listings

\- View and manage applications

\- Delete users and jobs



\### Employer

\- Employer registration and login

\- Employer dashboard

\- Post new jobs with company name

\- Edit and manage posted jobs

\- View applications received

\- Manage application statuses



\### Job Seeker

\- User registration and login

\- Browse available jobs

\- Search and explore job opportunities

\- Apply for jobs

\- View applied jobs and application status

\- Save jobs

\- View notifications

\- Manage profile

\- View application history



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- JavaScript

\- HTML5

\- CSS3

\- Axios

\- React Router

\- Vite



\*\*Backend\*\*

\- Java

\- Spring Boot

\- Spring Security

\- Spring Data JPA

\- Hibernate

\- JWT Authentication

\- Maven



\*\*Database\*\*

\- MySQL



\*\*Development Tools\*\*

\- Eclipse IDE

\- Visual Studio Code

\- Postman

\- Git and GitHub



\## Project Structure



```text

Job\_Portal\_Management\_System/

│

├── backend/

│   ├── src/

│   │   └── main/

│   │       ├── java/

│   │       └── resources/

│   └── pom.xml

│

├── Frontend/

│   ├── public/

│   ├── src/

│   │   ├── Pages/

│   │   ├── assets/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── main.jsx

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/sanketmapari/Job-Portal-Management-System.git

```



\### 2. Backend Setup



Open the backend folder:



```bash

cd backend

```



Configure your MySQL database and application environment variables.



Required configuration:



```properties

DB\_URL=jdbc:mysql://localhost:3306/jobportal\_db

DB\_USERNAME=your\_mysql\_username

DB\_PASSWORD=your\_mysql\_password

JWT\_SECRET=your\_secret\_key

```



Run the Spring Boot application:



```bash

mvn spring-boot:run

```



Backend runs at:



`http://localhost:8082`



\### 3. Frontend Setup



Open another terminal:



```bash

cd Frontend

```



Install dependencies:



```bash

npm install

```



Start the React application:



```bash

npm run dev

```



Frontend runs at:



`http://localhost:5173`



\## Authentication and Security



\- JWT-based authentication

\- Role-based authorization

\- Separate dashboards for Admin, Employer, and Job Seeker

\- Password encryption

\- Protected API endpoints



\## API Overview



| Module | Endpoint |

|---|---|

| User Registration | `POST /api/users/register` |

| User Login | `POST /api/users/login` |

| Employer Registration | `POST /api/users/register-employer` |



\## Database



The project uses MySQL for storing:



\- User information

\- Employer information

\- Job listings

\- Job applications

\- Saved jobs

\- Notifications

\- Application history



\## GitHub Repository



\[Job Portal Management System](https://github.com/sanketmapari/Job-Portal-Management-System)



\## Author



\*\*Sanket Mapari\*\*



GitHub: \[@sanketmapari](https://github.com/sanketmapari)



\---



\*This project was developed as a full-stack application to demonstrate frontend development, backend development, database integration, authentication, and role-based access control.\*

