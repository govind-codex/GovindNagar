import { TimelineProjectGrid } from "@/components/application/journey.static";

export const journey_data = [
  {
    date: "Sep 2023 - May 2027",
    role: "B.Tech at SKITM",
    content: (
      <>
        <p>
          I am pursuing a Bachelor of Technology at SKITM in Indore, Madhya
          Pradesh. My coursework and practice cover programming fundamentals,
          object-oriented programming, DBMS, operating systems, computer
          networks, and API design.
        </p>
      </>
    ),
  },
  {
    date: "Nov 2025 - Jan 2026",
    role: "Software Development Intern at IndoRyque Technologies",
    content: (
      <>
        <p>
          I worked on backend development with Node.js, Express.js, MongoDB,
          Mongoose, JWT authentication, RBAC, and RESTful APIs. The internship
          helped me connect clean API design with real application workflows.
        </p>
        <p className="mt-4">
          I also used Postman for testing, Git and GitHub for version control,
          and followed MVC structure, centralized error handling, and validation
          practices.
        </p>
      </>
    ),
  },
  {
    date: "Nov 2026 - Present",
    role: "Backend Developer Intern at Umbrella Protection System",
    content: (
      <p>
        I use Postman and MongoDB Compass to debug API requests, database
        queries, and validation errors. I also work on date filters, worklog
        calculations, and MongoDB aggregation pipelines for task and
        vulnerability reports.
      </p>
    ),
  },
  {
    date: "Projects",
    role: "Backend and Full-Stack Applications",
    content: (
      <>
        <p>
          My portfolio project focuses on financial planning, with backend APIs,
          database design, business logic, and frontend-to-backend integration.
        </p>
        <TimelineProjectGrid yearFilter={["2026"]} />
      </>
    ),
  },
];
