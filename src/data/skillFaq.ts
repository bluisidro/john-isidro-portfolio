export type InterviewQuestion = {
  question: string;
  answer: string;
  personalAnswer?: string;
  code?: string;
};

export type SkillFaq = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  experience: string;
  interviewQuestions: InterviewQuestion[];
};

export const skillFaqs: SkillFaq[] = [
  // Languages
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Languages",
    summary:
      "A statically-typed superset of JavaScript that adds compile-time type safety to large codebases.",
    experience:
      "TypeScript is my default language — I've developed most of my main projects with it, across both NestJS/Node.js backends and React/Next.js frontends.",
    interviewQuestions: [
      {
        question: "What are the main benefits of using TypeScript over plain JavaScript?",
        answer:
          "TypeScript adds static typing, which catches type-related bugs at compile time, improves IDE autocompletion and refactoring safety, and makes large codebases easier to navigate and maintain.",
        personalAnswer:
          "TypeScript provides static typing, which helps catch errors during development instead of at runtime. It also offers better code completion, improved readability, easier debugging, and better maintainability. Overall, it makes applications more reliable and easier to manage, especially in large projects.",
      },
      {
        question: "What's the difference between `interface` and `type` in TypeScript?",
        answer:
          "Both can describe object shapes, but interfaces support declaration merging and are generally preferred for public APIs, while type aliases can represent unions, intersections, and primitives that interfaces cannot.",
        personalAnswer: "Both are used to define types in TypeScript. I typically use interfaces for object structures because they're easy to extend, while I use type aliases when I need more flexibility, such as union types or intersections. They have overlapping functionality, so the choice often depends on the use case.",
        code: `interface User {
  id: string;
  name: string;
}

// declaration merging — adding to the same interface later
interface User {
  email: string;
}

// type alias — can express unions, which interfaces cannot
type Status = "active" | "suspended" | "banned";`,
       },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    category: "Languages",
    summary:
      "The core scripting language of the web, running on both browser and Node.js runtimes.",
    experience:
      "JavaScript underpins every project I've shipped — from early full-stack work at Dunbrae Subic and Lagility to the Node.js services I architect today.",
    interviewQuestions: [
      {
        question: "What's the difference between `==` and `===` in JavaScript?",
        answer:
          "`==` performs type coercion before comparing values, while `===` compares both value and type without coercion, which is why strict equality is generally recommended.",
      },
      {
        question: "Explain closures in JavaScript.",
        answer:
          "A closure is a function that retains access to its lexical scope even after the outer function has returned, allowing it to remember and manipulate variables from that scope.",
        code: `function createCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2 — "count" is remembered between calls`,
      },
    ],
  },
  {
    slug: "python",
    name: "Python",
    category: "Languages",
    summary:
      "A general-purpose language known for readability, widely used for scripting, automation, and data tooling.",
    experience:
      "I reach for Python for automation scripts, internal tooling, and occasional data-processing tasks that sit alongside my primary Node.js/TypeScript stack.",
    interviewQuestions: [
      {
        question: "What's the difference between a list and a tuple in Python?",
        answer:
          "Lists are mutable and defined with square brackets, while tuples are immutable and defined with parentheses — tuples are typically used for fixed collections of values.",
      },
      {
        question: "What is a Python decorator?",
        answer:
          "A decorator is a function that wraps another function to extend or modify its behavior without changing its source code, commonly used for logging, caching, or access control.",
      },
    ],
  },
  {
    slug: "sql",
    name: "SQL",
    category: "Languages",
    summary:
      "The standard language for querying and manipulating relational databases.",
    experience:
      "I write SQL daily for schema design, query optimization, and performance tuning across PostgreSQL, MySQL, and MSSQL systems.",
    interviewQuestions: [
      {
        question: "What's the difference between `INNER JOIN` and `LEFT JOIN`?",
        answer:
          "An `INNER JOIN` returns only rows with matches in both tables, while a `LEFT JOIN` returns all rows from the left table and matched rows from the right, with NULLs where there's no match.",
        code: `-- only customers who have placed an order
SELECT c.name, o.id
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id;

-- all customers, with NULL order info if they have none
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;`,
      },
      {
        question: "What is a database index and why does it matter?",
        answer:
          "An index is a data structure that speeds up data retrieval on a table at the cost of additional storage and slower writes, and choosing the right indexes is key to query performance.",
      },
    ],
  },

  // Backend Architecture
  {
    slug: "nestjs",
    name: "NestJS",
    category: "Backend Architecture",
    summary:
      "A progressive Node.js framework that brings structured, Angular-inspired architecture to backend services.",
    experience:
      "NestJS is my primary framework for building microservices at MADLABS — I use its modular architecture, dependency injection, and decorators to keep large, polyglot codebases maintainable.",
    interviewQuestions: [
      {
        question: "What problem does NestJS solve compared to using Express directly?",
        answer:
          "NestJS provides an opinionated, modular architecture with built-in dependency injection, decorators, and conventions, which makes large codebases easier to structure and test compared to the minimal, unopinionated nature of Express.",
      },
      {
        question: "What is dependency injection and how does NestJS use it?",
        answer:
          "Dependency injection is a design pattern where a class receives its dependencies externally rather than creating them itself; NestJS implements this natively through its IoC container, making services easy to swap and mock in tests.",
      },
    ],
  },
  {
    slug: "node-js",
    name: "Node.js",
    category: "Backend Architecture",
    summary:
      "A JavaScript runtime built on Chrome's V8 engine for building scalable server-side applications.",
    experience:
      "Node.js has been the backbone of nearly every backend system I've built, from early REST APIs at Dunbrae Subic to today's distributed microservices.",
    interviewQuestions: [
      {
        question: "How does Node.js handle concurrency given it's single-threaded?",
        answer:
          "Node.js uses a non-blocking, event-driven I/O model with an event loop, offloading I/O operations to the system and processing callbacks asynchronously rather than blocking the main thread.",
      },
      {
        question: "What is the event loop in Node.js?",
        answer:
          "The event loop is the mechanism that allows Node.js to perform non-blocking I/O by continuously checking a queue of callbacks and executing them once the call stack is empty.",
      },
    ],
  },
  {
    slug: "express",
    name: "Express",
    category: "Backend Architecture",
    summary: "A minimal, flexible Node.js web framework for building APIs and web servers.",
    experience:
      "I used Express extensively at TAS Tradesoft and Dunbrae Subic to build lightweight REST APIs before standardizing on NestJS for larger systems.",
    interviewQuestions: [
      {
        question: "What is middleware in Express?",
        answer:
          "Middleware are functions that have access to the request, response, and next function in the request-response cycle, used for tasks like logging, authentication, and error handling.",
      },
      {
        question: "How do you handle errors globally in an Express app?",
        answer:
          "By defining an error-handling middleware function with four parameters (err, req, res, next) placed after all other routes and middleware.",
      },
    ],
  },
  {
    slug: "fastify",
    name: "Fastify",
    category: "Backend Architecture",
    summary: "A low-overhead Node.js web framework focused on speed and schema-based validation.",
    experience:
      "I've adopted Fastify for performance-sensitive services where request throughput and low latency mattered more than framework conventions.",
    interviewQuestions: [
      {
        question: "Why would you choose Fastify over Express?",
        answer:
          "Fastify is built for performance, offering lower overhead and built-in schema-based validation and serialization, which can significantly reduce response times under load compared to Express.",
      },
      {
        question: "What role does JSON schema play in Fastify?",
        answer:
          "Fastify uses JSON schema to validate incoming requests and serialize responses faster, since it can pre-compile the serialization logic ahead of time.",
      },
    ],
  },
  {
    slug: "restful-apis",
    name: "RESTful APIs",
    category: "Backend Architecture",
    summary:
      "An architectural style for designing networked APIs around resources and standard HTTP verbs.",
    experience:
      "I've designed and documented RESTful APIs supporting high-volume, mission-critical operations throughout my career, with an emphasis on consistent versioning and clear contracts.",
    interviewQuestions: [
      {
        question: "What makes an API RESTful?",
        answer:
          "A RESTful API follows REST principles — statelessness, resource-based URLs, and standard HTTP verbs — to create a predictable, uniform interface between client and server.",
      },
      {
        question: "How do you handle API versioning?",
        answer:
          "Common approaches include versioning via the URL path (e.g. /v1/), custom headers, or query parameters, each balancing discoverability against backward compatibility.",
      },
    ],
  },
  {
    slug: "graphql",
    name: "GraphQL",
    category: "Backend Architecture",
    summary: "A query language for APIs that lets clients request exactly the data they need.",
    experience:
      "I've built GraphQL layers alongside REST APIs to support flexible, high-volume data federation across enterprise platforms.",
    interviewQuestions: [
      {
        question: "What problem does GraphQL solve that REST doesn't?",
        answer:
          "GraphQL lets clients request exactly the fields they need in a single query, avoiding the over-fetching or under-fetching of data that's common with fixed REST endpoints.",
      },
      {
        question: "What is the N+1 problem in GraphQL and how do you solve it?",
        answer:
          "It occurs when resolving a list of items triggers a separate database query for each item's related data; it's typically solved using a batching tool like DataLoader.",
      },
    ],
  },
  {
    slug: "websockets-socket-io",
    name: "WebSockets (Socket.IO)",
    category: "Backend Architecture",
    summary:
      "A protocol/library pairing for persistent, bidirectional real-time communication between client and server.",
    experience:
      "I designed low-latency, event-driven communication tiers using Socket.IO for real-time features backed by Kafka and RabbitMQ messaging.",
    interviewQuestions: [
      {
        question: "How does WebSocket differ from traditional HTTP requests?",
        answer:
          "WebSocket establishes a single, persistent, full-duplex connection that allows real-time, bidirectional communication, unlike HTTP's request-response model which requires a new connection for each exchange.",
      },
      {
        question: "Why use Socket.IO instead of raw WebSockets?",
        answer:
          "Socket.IO adds automatic reconnection, fallback transports, and room/namespace abstractions on top of WebSockets, making real-time features easier to build reliably across different network conditions.",
      },
    ],
  },

  // Frontend Frameworks
  {
    slug: "html5",
    name: "HTML5",
    category: "Frontend Frameworks",
    summary: "The markup language that structures content on the web.",
    experience:
      "Solid HTML5 fundamentals underpin every interface I build, with a focus on semantic markup and accessibility.",
    interviewQuestions: [
      {
        question: "What are semantic HTML elements and why do they matter?",
        answer:
          "Semantic elements like `<article>`, `<nav>`, and `<section>` describe their meaning to browsers and assistive technology, improving accessibility and SEO compared to generic `<div>` elements.",
      },
      {
        question: "What's the purpose of `data-*` attributes?",
        answer:
          "They let you store custom data directly on HTML elements without breaking validation, which JavaScript can then read via the dataset API.",
      },
    ],
  },
  {
    slug: "css3",
    name: "CSS3",
    category: "Frontend Frameworks",
    summary:
      "The styling language used to control layout, appearance, and responsiveness of web pages.",
    experience:
      "I use modern CSS3 (Flexbox, Grid, custom properties) to build responsive, polished interfaces — including the design system behind this portfolio.",
    interviewQuestions: [
      {
        question: "What's the difference between Flexbox and Grid?",
        answer:
          "Flexbox is designed for one-dimensional layouts (row or column), while Grid is built for two-dimensional layouts, letting you control rows and columns simultaneously.",
      },
      {
        question: "What is the CSS box model?",
        answer:
          "It describes how an element's total size is calculated from its content, padding, border, and margin, which is essential for predictable layout sizing.",
      },
    ],
  },
  {
    slug: "react",
    name: "React",
    category: "Frontend Frameworks",
    summary: "A component-based JavaScript library for building user interfaces.",
    experience:
      "React is my default choice for building interactive frontends, paired with TypeScript for type-safe component APIs.",
    interviewQuestions: [
      {
        question: "What's the difference between state and props in React?",
        answer:
          "Props are read-only data passed from a parent to a child component, while state is data managed internally within a component that can change over time and trigger re-renders.",
      },
      {
        question: "What problem do React hooks solve?",
        answer:
          "Hooks let function components use state and lifecycle features without needing class components, making logic easier to reuse via custom hooks.",
      },
    ],
  },
  {
    slug: "next-js",
    name: "Next.js",
    category: "Frontend Frameworks",
    summary:
      "A React framework providing routing, server rendering, and full-stack capabilities out of the box.",
    experience:
      "I use Next.js for full-stack React applications, including this portfolio, leveraging the App Router for server components and performant rendering.",
    interviewQuestions: [
      {
        question: "What's the difference between Server Components and Client Components in Next.js?",
        answer:
          "Server Components render on the server and ship no JavaScript to the client by default, while Client Components run in the browser and are needed for interactivity like event handlers and state.",
      },
      {
        question: "What rendering strategies does Next.js support?",
        answer:
          "Next.js supports static generation, server-side rendering, incremental static regeneration, and client-side rendering, letting you choose the right strategy per route.",
      },
    ],
  },
  {
    slug: "angular",
    name: "Angular",
    category: "Frontend Frameworks",
    summary: "A full-featured, opinionated frontend framework maintained by Google.",
    experience:
      "I've delivered Angular frontends for enterprise clients earlier in my career, working within its module and dependency-injection system.",
    interviewQuestions: [
      {
        question: "What is a service in Angular and why use dependency injection?",
        answer:
          "A service is a reusable class that encapsulates logic like data access, injected into components via Angular's DI system so dependencies are easy to test and swap.",
      },
      {
        question: "What's the difference between a component and a directive in Angular?",
        answer:
          "A component is a directive with its own template, while a directive (structural or attribute) modifies the behavior or appearance of existing DOM elements without a template of its own.",
      },
    ],
  },
  {
    slug: "vue-js",
    name: "Vue.js",
    category: "Frontend Frameworks",
    summary: "A progressive JavaScript framework for building user interfaces incrementally.",
    experience:
      "I've used Vue.js on client projects that required a lighter-weight frontend framework than Angular or React.",
    interviewQuestions: [
      {
        question: "What is reactivity in Vue and how does it work?",
        answer:
          "Vue tracks dependencies between component state and the DOM, automatically re-rendering parts of the UI when reactive data changes, using a proxy-based reactivity system in Vue 3.",
      },
      {
        question: "What's the difference between `computed` properties and `methods` in Vue?",
        answer:
          "Computed properties are cached based on their reactive dependencies and only recompute when those change, while methods run every time they're called, regardless of dependencies.",
      },
    ],
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    category: "Frontend Frameworks",
    summary: "A utility-first CSS framework for building custom designs without leaving your markup.",
    experience:
      "I use Tailwind CSS to build consistent, maintainable design systems quickly — it's what powers the styling of this portfolio.",
    interviewQuestions: [
      {
        question: "What's the main philosophy behind Tailwind CSS compared to traditional CSS?",
        answer:
          "Tailwind uses utility-first classes applied directly in markup instead of writing custom CSS rules, which speeds up development and keeps styling co-located with components.",
      },
      {
        question: "How do you keep Tailwind projects maintainable as they grow?",
        answer:
          "By extracting repeated utility patterns into reusable components, using Tailwind's config for design tokens, and relying on tools like `@apply` sparingly for shared styles.",
      },
    ],
  },
  {
    slug: "bootstrap",
    name: "Bootstrap",
    category: "Frontend Frameworks",
    summary:
      "A component-based CSS framework for building responsive layouts quickly with pre-built UI patterns.",
    experience:
      "I've used Bootstrap for fast, consistent UI scaffolding on projects like TaskFlow Pro, the California paper-to-digital records system, the Warehouse Inventory Lookup System, and the Special Needs Children Support Website.",
    interviewQuestions: [
      {
        question: "What's the trade-off of using Bootstrap compared to a utility-first framework like Tailwind?",
        answer:
          "Bootstrap ships pre-built components and a consistent look out of the box, which speeds up development, but customizing beyond its defaults often means overriding more CSS than with a utility-first approach.",
      },
      {
        question: "How does Bootstrap's grid system work?",
        answer:
          "It's a 12-column responsive grid built on Flexbox, where you define row/column classes with breakpoint modifiers to control layout across screen sizes.",
      },
    ],
  },

  // Databases & Caching
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "Databases & Caching",
    summary:
      "An advanced open-source relational database known for standards compliance and extensibility.",
    experience:
      "PostgreSQL is my preferred relational database for new systems — I've designed schemas, written migrations, and tuned multi-tenant clusters for large-scale performance.",
    interviewQuestions: [
      {
        question: "What are the advantages of PostgreSQL over MySQL?",
        answer:
          "PostgreSQL offers stronger standards compliance, advanced data types (like JSONB and arrays), and more powerful indexing options, making it well suited for complex queries and data integrity requirements.",
      },
      {
        question: "What is a database migration and why is it important?",
        answer:
          "A migration is a version-controlled, incremental change to a database schema, ensuring that schema changes are tracked, repeatable, and safely applied across environments.",
      },
    ],
  },
  {
    slug: "mysql",
    name: "MySQL",
    category: "Databases & Caching",
    summary: "A widely-used open-source relational database management system.",
    experience:
      "I've designed and optimized MySQL schemas for operational systems, particularly during my time at Dunbrae Subic.",
    interviewQuestions: [
      {
        question: "What storage engines does MySQL support and why does it matter?",
        answer:
          "MySQL supports engines like InnoDB (the default, supporting transactions and foreign keys) and MyISAM (faster for read-heavy workloads but without transaction support), and the choice affects consistency and performance.",
      },
      {
        question: "How do you optimize a slow MySQL query?",
        answer:
          "Start by examining the query execution plan with `EXPLAIN`, then add appropriate indexes, avoid `SELECT *`, and restructure queries to reduce full table scans.",
      },
    ],
  },
  {
    slug: "mssql",
    name: "MSSQL",
    category: "Databases & Caching",
    summary: "Microsoft's enterprise relational database platform.",
    experience:
      "I've worked with MSSQL on enterprise projects requiring integration with existing Microsoft-centric infrastructure.",
    interviewQuestions: [
      {
        question: "What's a stored procedure and why use one in MSSQL?",
        answer:
          "A stored procedure is precompiled SQL logic stored in the database, reducing network round-trips and centralizing business logic that multiple applications can reuse.",
      },
      {
        question: "What's the difference between clustered and non-clustered indexes?",
        answer:
          "A clustered index determines the physical order of data in a table (only one per table), while non-clustered indexes are separate structures that point back to the data, and a table can have many of them.",
      },
    ],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    category: "Databases & Caching",
    summary: "A document-oriented NoSQL database designed for flexible, JSON-like data models.",
    experience:
      "I use MongoDB when a project's data shape is naturally document-oriented or requires flexible schemas over strict relational structure.",
    interviewQuestions: [
      {
        question: "When would you choose MongoDB over a relational database?",
        answer:
          "MongoDB fits well when data is naturally document-shaped, schemas evolve frequently, or horizontal scaling is a priority over strict relational integrity and complex joins.",
      },
      {
        question: "What is a MongoDB aggregation pipeline?",
        answer:
          "It's a sequence of stages (like `$match`, `$group`, `$sort`) that process documents to transform and compute results, similar to a SQL GROUP BY but far more flexible.",
      },
    ],
  },
  {
    slug: "redis",
    name: "Redis",
    category: "Databases & Caching",
    summary: "An in-memory data store used for caching, session storage, and lightweight messaging.",
    experience:
      "I've implemented Redis caching layers to optimize large-scale system performance, plus Redis Pub/Sub for lightweight real-time messaging.",
    interviewQuestions: [
      {
        question: "What are common use cases for Redis beyond caching?",
        answer:
          "Redis is also used for session storage, rate limiting, leaderboards (via sorted sets), distributed locks, and lightweight pub/sub messaging.",
      },
      {
        question: "How does Redis achieve persistence despite being an in-memory store?",
        answer:
          "Redis offers RDB snapshotting and AOF (append-only file) logging, letting you balance durability against performance depending on your use case.",
      },
    ],
  },

  // Cloud & DevOps
  {
    slug: "aws",
    name: "AWS (EC2, S3, Lambda, Lightsail)",
    category: "Cloud & DevOps",
    summary: "Amazon's cloud platform providing compute, storage, and serverless infrastructure.",
    experience:
      "AWS is my primary cloud platform — I manage EC2-based deployments, S3 storage, Lambda functions, and Lightsail instances as part of end-to-end infrastructure ownership.",
    interviewQuestions: [
      {
        question: "What's the difference between EC2 and Lambda?",
        answer:
          "EC2 gives you full control over a virtual server you manage and pay for continuously, while Lambda runs code in response to events without managing servers, and you only pay for execution time.",
      },
      {
        question: "How do you secure access to AWS resources?",
        answer:
          "Through IAM roles and policies that follow the principle of least privilege, avoiding long-lived credentials in code and preferring temporary, scoped access.",
      },
    ],
  },
  {
    slug: "docker",
    name: "Docker",
    category: "Cloud & DevOps",
    summary:
      "A containerization platform for packaging and running applications consistently across environments.",
    experience:
      "I containerize every service I build with Docker, and have led Docker-based automation pipelines integrated with Kubernetes and Terraform.",
    interviewQuestions: [
      {
        question: "What's the difference between a Docker image and a container?",
        answer:
          "An image is a static, read-only template containing an application and its dependencies, while a container is a running instance of that image.",
      },
      {
        question: "Why use multi-stage builds in Docker?",
        answer:
          "Multi-stage builds let you compile or build an app in one stage and copy only the final artifacts into a slimmer runtime image, reducing final image size and attack surface.",
      },
    ],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    category: "Cloud & DevOps",
    summary: "An open-source platform for orchestrating containerized applications at scale.",
    experience:
      "I've orchestrated containerized deployments with Kubernetes as part of cloud automation pipelines spanning multiple AWS environments.",
    interviewQuestions: [
      {
        question: "What is a Kubernetes Pod?",
        answer:
          "A Pod is the smallest deployable unit in Kubernetes, typically wrapping one or more tightly coupled containers that share networking and storage.",
      },
      {
        question: "How does Kubernetes handle scaling and self-healing?",
        answer:
          "Through controllers like Deployments and the Horizontal Pod Autoscaler, Kubernetes continuously reconciles the desired state, restarting failed pods and scaling replicas based on load.",
      },
    ],
  },
  {
    slug: "terraform",
    name: "Terraform",
    category: "Cloud & DevOps",
    summary:
      "An infrastructure-as-code tool for provisioning and managing cloud resources declaratively.",
    experience:
      "I use Terraform to codify infrastructure, enabling repeatable, auditable deployments across environments.",
    interviewQuestions: [
      {
        question: "What is the benefit of infrastructure as code with Terraform?",
        answer:
          "It makes infrastructure changes version-controlled, repeatable, and reviewable like application code, reducing configuration drift and manual errors.",
      },
      {
        question: "What is Terraform state and why is it important?",
        answer:
          "State is Terraform's record of the real-world resources it manages, used to plan changes accurately; it must be stored and locked carefully (e.g. in a remote backend) when working in a team.",
      },
    ],
  },
  {
    slug: "jenkins",
    name: "Jenkins",
    category: "Cloud & DevOps",
    summary: "An open-source automation server commonly used to build CI/CD pipelines.",
    experience:
      "I've built and maintained Jenkins pipelines to automate testing, builds, and deployments across several teams.",
    interviewQuestions: [
      {
        question: "What is a Jenkins pipeline and why use 'pipeline as code'?",
        answer:
          "A pipeline defines the build/test/deploy stages as code (typically in a Jenkinsfile), making the CI/CD process version-controlled, reviewable, and reproducible across environments.",
      },
      {
        question: "How do you handle secrets in a Jenkins pipeline?",
        answer:
          "Through Jenkins' built-in credentials store, injecting secrets as environment variables at runtime rather than hardcoding them in the pipeline script.",
      },
    ],
  },
  {
    slug: "nginx",
    name: "Nginx",
    category: "Cloud & DevOps",
    summary: "A high-performance web server and reverse proxy.",
    experience:
      "I configure Nginx as a reverse proxy and load balancer in front of Node.js services in production deployments.",
    interviewQuestions: [
      {
        question: "What's the difference between a forward proxy and a reverse proxy?",
        answer:
          "A forward proxy sits in front of clients and forwards their requests out to the internet, while a reverse proxy like Nginx sits in front of servers, forwarding client requests to the appropriate backend.",
      },
      {
        question: "How does Nginx help with load balancing?",
        answer:
          "Nginx can distribute incoming requests across multiple backend servers using strategies like round-robin, least connections, or IP hash, improving availability and performance.",
      },
    ],
  },
  {
    slug: "cloudflare",
    name: "Cloudflare",
    category: "Cloud & DevOps",
    summary: "A CDN and edge security platform for performance and protection.",
    experience:
      "I use Cloudflare for CDN caching, DNS management, and basic DDoS/security protection on production deployments.",
    interviewQuestions: [
      {
        question: "How does a CDN like Cloudflare improve site performance?",
        answer:
          "It caches static content at edge locations close to users, reducing latency, and offloads traffic from the origin server.",
      },
      {
        question: "What protection does Cloudflare provide against attacks?",
        answer:
          "It offers DDoS mitigation, a web application firewall, and bot management, filtering malicious traffic before it reaches the origin server.",
      },
    ],
  },
  {
    slug: "firebase",
    name: "Firebase",
    category: "Cloud & DevOps",
    summary: "Google's platform for backend services like auth, real-time database, and hosting.",
    experience:
      "I've used Firebase for rapid prototyping and lightweight backend needs — particularly auth and real-time data sync — on smaller projects.",
    interviewQuestions: [
      {
        question: "What are the trade-offs of using Firebase for a backend?",
        answer:
          "Firebase accelerates development with managed auth, real-time database, and hosting, but can be harder to customize for complex relational data and may lead to vendor lock-in.",
      },
      {
        question: "How does Firebase's real-time database sync data across clients?",
        answer:
          "It uses persistent WebSocket connections to push data changes to all connected clients immediately, rather than requiring clients to poll for updates.",
      },
    ],
  },
  {
    slug: "azure",
    name: "Azure",
    category: "Cloud & DevOps",
    summary: "Microsoft's cloud computing platform.",
    experience:
      "I've worked with Azure on projects requiring integration with Microsoft-centric enterprise environments.",
    interviewQuestions: [
      {
        question: "What's Azure's equivalent to AWS Lambda?",
        answer: "Azure Functions provides the same serverless, event-driven compute model as AWS Lambda.",
      },
      {
        question: "What is an Azure Resource Group?",
        answer:
          "It's a logical container that groups related Azure resources together for unified management, access control, and billing.",
      },
    ],
  },
  {
    slug: "gcp",
    name: "GCP",
    category: "Cloud & DevOps",
    summary: "Google's cloud computing platform.",
    experience:
      "I've deployed and managed workloads on GCP as an alternative cloud environment depending on client infrastructure requirements.",
    interviewQuestions: [
      {
        question: "What's a common reason teams choose GCP over AWS or Azure?",
        answer:
          "GCP is often chosen for its strengths in data analytics and machine learning tooling (like BigQuery and Vertex AI), as well as its global network infrastructure.",
      },
      {
        question: "What is Google Cloud IAM used for?",
        answer:
          "It manages who (identity) has what access (role) to which GCP resources, following the principle of least privilege similar to AWS IAM.",
      },
    ],
  },

  // Messaging & Event-Driven
  {
    slug: "kafka",
    name: "Kafka",
    category: "Messaging & Event-Driven",
    summary: "A distributed event-streaming platform for high-throughput, durable messaging.",
    experience:
      "I've designed low-latency, event-driven communication tiers using Kafka to decouple services in large microservice architectures.",
    interviewQuestions: [
      {
        question: "What makes Kafka different from a traditional message queue?",
        answer:
          "Kafka retains messages on disk for a configurable period and allows multiple consumers to read the same stream independently, unlike traditional queues where a message is typically removed once consumed.",
      },
      {
        question: "What is a Kafka partition and why does it matter?",
        answer:
          "A partition is a subset of a topic's data that enables parallelism — more partitions allow more consumers to process messages concurrently, improving throughput.",
      },
    ],
  },
  {
    slug: "rabbitmq",
    name: "RabbitMQ",
    category: "Messaging & Event-Driven",
    summary: "A message broker implementing flexible queuing and routing patterns.",
    experience:
      "I've used RabbitMQ for reliable task queuing and service-to-service messaging in distributed systems.",
    interviewQuestions: [
      {
        question: "What's the difference between a queue and an exchange in RabbitMQ?",
        answer:
          "An exchange receives messages from producers and routes them to one or more queues based on routing rules, while a queue stores messages until a consumer processes them.",
      },
      {
        question: "What delivery guarantees does RabbitMQ provide?",
        answer:
          "With acknowledgments and persistent messages, RabbitMQ can guarantee at-least-once delivery, though consumers must handle potential duplicate messages idempotently.",
      },
    ],
  },
  {
    slug: "redis-pub-sub",
    name: "Redis Pub/Sub",
    category: "Messaging & Event-Driven",
    summary: "Redis's lightweight publish/subscribe messaging pattern.",
    experience:
      "I use Redis Pub/Sub for lightweight, low-latency real-time notifications where a full message broker would be overkill.",
    interviewQuestions: [
      {
        question:
          "What's a limitation of Redis Pub/Sub compared to a message broker like RabbitMQ?",
        answer:
          "Redis Pub/Sub is fire-and-forget — if no subscriber is listening when a message is published, it's lost, unlike RabbitMQ or Kafka which can persist and redeliver messages.",
      },
      {
        question: "When would you choose Redis Pub/Sub over Kafka?",
        answer:
          "When you need simple, low-latency real-time notifications and don't need message durability or replay, Redis Pub/Sub is a lighter-weight option.",
      },
    ],
  },
  {
    slug: "event-driven-architectures",
    name: "Event-Driven Architectures",
    category: "Messaging & Event-Driven",
    summary:
      "A design pattern where services communicate through emitted and consumed events rather than direct calls.",
    experience:
      "I architect systems around event-driven patterns to decouple services, improve resilience, and support real-time features at scale.",
    interviewQuestions: [
      {
        question: "What are the trade-offs of event-driven architecture?",
        answer:
          "It improves decoupling, scalability, and resilience, but adds complexity around eventual consistency, debugging distributed flows, and ensuring exactly-once or idempotent processing.",
      },
      {
        question:
          "What's the difference between choreography and orchestration in event-driven systems?",
        answer:
          "Choreography lets services react to events independently without central control, while orchestration uses a central coordinator to direct the sequence of steps across services.",
      },
    ],
  },

  // Security & Auth
  {
    slug: "oauth2",
    name: "OAuth2",
    category: "Security & Auth",
    summary: "An industry-standard authorization framework for delegated access.",
    experience:
      "I've implemented OAuth2 flows to secure APIs and enable third-party integrations without exposing user credentials.",
    interviewQuestions: [
      {
        question:
          "What's the difference between authentication and authorization, and where does OAuth2 fit?",
        answer:
          "Authentication verifies who a user is, while authorization determines what they can access; OAuth2 is an authorization framework that lets a user grant limited access to their resources without sharing credentials.",
      },
      {
        question:
          "What's the difference between the authorization code flow and client credentials flow?",
        answer:
          "The authorization code flow is used when a user is present and grants delegated access, while the client credentials flow is used for machine-to-machine authentication with no user involved.",
      },
    ],
  },
  {
    slug: "openid-connect",
    name: "OpenID Connect",
    category: "Security & Auth",
    summary: "An identity layer built on top of OAuth2 for authentication.",
    experience:
      "I've used OpenID Connect alongside OAuth2 to build standards-compliant authentication layers for enterprise applications.",
    interviewQuestions: [
      {
        question: "How does OpenID Connect relate to OAuth2?",
        answer:
          "OpenID Connect is an identity layer built on top of OAuth2, adding a standardized ID token (a JWT) that proves a user's identity, not just granting access to resources.",
      },
      {
        question: "What is an ID token and how does it differ from an access token?",
        answer:
          "An ID token contains verified identity claims about the user and is meant for the client to consume, while an access token is used to authorize API requests on the user's behalf.",
      },
    ],
  },
  {
    slug: "jwt-authentication",
    name: "JWT Authentication",
    category: "Security & Auth",
    summary: "A compact, signed token format used to securely transmit identity claims.",
    experience:
      "JWT-based authentication is my default approach for stateless API security across the services I build.",
    interviewQuestions: [
      {
        question: "What are the security risks of JWTs and how do you mitigate them?",
        answer:
          "Risks include token theft and long-lived tokens being hard to revoke; mitigations include short expiry times, refresh token rotation, and storing tokens securely (e.g. HttpOnly cookies instead of localStorage).",
      },
      {
        question: "What's inside a JWT?",
        answer:
          "A JWT has three parts — a header (algorithm/type), a payload (claims), and a signature — allowing a server to verify the token wasn't tampered with.",
      },
    ],
  },
  {
    slug: "owasp-security-testing",
    name: "OWASP Security Testing",
    category: "Security & Auth",
    summary: "Security testing practices based on the OWASP Top 10 vulnerability categories.",
    experience:
      "I conduct OWASP-aligned security audits and testing as part of establishing robust authorization layers on every project.",
    interviewQuestions: [
      {
        question: "What are a few items from the OWASP Top 10 you actively test for?",
        answer:
          "Common ones include injection flaws, broken authentication, security misconfiguration, and cross-site scripting (XSS) — each requiring different testing and mitigation approaches.",
      },
      {
        question: "What's the difference between SAST and DAST?",
        answer:
          "SAST (static analysis) scans source code for vulnerabilities without running the app, while DAST (dynamic analysis) tests a running application by simulating attacks against it.",
      },
    ],
  },

  // Payments & Billing
  {
    slug: "stripe",
    name: "Stripe",
    category: "Payments & Billing",
    summary: "A developer-friendly payment processing platform for cards and subscriptions.",
    experience:
      "I've integrated Stripe for card payments and subscription billing, handling webhook-driven reconciliation and idempotent transaction processing.",
    interviewQuestions: [
      {
        question: "How do you ensure a Stripe webhook is handled safely?",
        answer:
          "By verifying the webhook signature against Stripe's signing secret and processing events idempotently, since Stripe may send the same event more than once.",
      },
      {
        question: "What's the difference between a PaymentIntent and a Charge in Stripe?",
        answer:
          "A PaymentIntent tracks a payment through its full lifecycle, including authentication steps like 3D Secure, while a Charge is a simpler, older API representing a single payment attempt.",
      },
    ],
  },
  {
    slug: "paypal",
    name: "PayPal",
    category: "Payments & Billing",
    summary: "A widely-used global payment platform supporting checkout and wallet payments.",
    experience:
      "I've integrated PayPal as a payment option, managing the request/webhook lifecycle alongside other gateways.",
    interviewQuestions: [
      {
        question: "What's the difference between PayPal's Checkout and Payouts APIs?",
        answer:
          "Checkout handles accepting payments from customers, while Payouts is used for sending money out, such as refunds or disbursements to multiple recipients.",
      },
      {
        question: "How do you handle a PayPal payment that's pending or requires manual review?",
        answer:
          "By listening for IPN (Instant Payment Notification) or webhook status updates and only fulfilling the order once a completed status is confirmed, rather than assuming success immediately after checkout.",
      },
    ],
  },
  {
    slug: "dragonpay",
    name: "DragonPay",
    category: "Payments & Billing",
    summary: "A Philippine payment gateway supporting over-the-counter and online bank payments.",
    experience:
      "I've integrated DragonPay to support local payment channels for Philippine-based customers, including OTC settlement flows.",
    interviewQuestions: [
      {
        question:
          "How does an over-the-counter (OTC) payment flow like DragonPay's differ from card payments?",
        answer:
          "OTC payments generate a reference number the customer pays at a physical partner location or online banking portal, so confirmation is asynchronous and requires polling or webhook callbacks rather than an instant response.",
      },
      {
        question: "What's a key challenge when integrating asynchronous payment gateways like DragonPay?",
        answer:
          "Handling the delay between payment initiation and confirmation gracefully — usually by keeping the order in a pending state and updating it reliably once the callback is received.",
      },
    ],
  },
  {
    slug: "xendit",
    name: "Xendit",
    category: "Payments & Billing",
    summary: "A Southeast Asian payment gateway supporting cards, e-wallets, and bank transfers.",
    experience:
      "I've integrated Xendit to support a broader range of Southeast Asian payment methods beyond cards.",
    interviewQuestions: [
      {
        question: "What makes Xendit appealing for Southeast Asian markets specifically?",
        answer:
          "It provides unified access to region-specific payment methods — like local e-wallets and bank transfers — through a single API, avoiding the need to integrate each local provider separately.",
      },
      {
        question:
          "How do you handle currency and payment method differences across SEA countries in a single integration?",
        answer:
          "By abstracting the payment method selection in your checkout flow and letting Xendit's API handle the underlying routing to the appropriate local method and currency.",
      },
    ],
  },
  {
    slug: "gcash",
    name: "GCash",
    category: "Payments & Billing",
    summary: "A leading Philippine mobile wallet used for digital payments.",
    experience: "I've integrated GCash as an e-wallet payment option for Philippine-market applications.",
    interviewQuestions: [
      {
        question: "What's a key consideration when integrating an e-wallet like GCash?",
        answer:
          "Ensuring the redirect/callback flow (since e-wallet payments typically happen in a separate app or page) is handled reliably, with proper timeout and failure handling if the user abandons the flow.",
      },
      {
        question: "How do you reconcile e-wallet payments like GCash with your internal order records?",
        answer:
          "By matching transaction references from the gateway's webhook payload against your order IDs and updating order status only after verifying the payment status server-side.",
      },
    ],
  },
  {
    slug: "maya",
    name: "Maya",
    category: "Payments & Billing",
    summary: "A Philippine digital wallet and payments platform (formerly PayMaya).",
    experience:
      "I've integrated Maya alongside GCash to give Philippine users multiple e-wallet payment options.",
    interviewQuestions: [
      {
        question: "How does integrating Maya differ from integrating GCash?",
        answer:
          "The core flow is similar (redirect-based e-wallet payment with asynchronous confirmation), but API contracts, authentication, and webhook payloads differ, so most teams abstract payment gateways behind a common internal interface.",
      },
      {
        question: "Why offer multiple e-wallets like GCash and Maya instead of just one?",
        answer:
          "Different customers prefer different wallets, so supporting multiple options reduces checkout friction and abandonment in markets where e-wallet usage is fragmented.",
      },
    ],
  },

  // Tools & Testing
  {
    slug: "git",
    name: "Git",
    category: "Tools & Testing",
    summary: "A distributed version control system for tracking code changes.",
    experience:
      "Git is central to every workflow I run, from solo projects to leading branching strategies for engineering teams.",
    interviewQuestions: [
      {
        question: "What's the difference between `git merge` and `git rebase`?",
        answer:
          "Merge combines histories by creating a new merge commit, preserving the original branch history, while rebase replays commits onto a new base, producing a linear history but rewriting commit hashes.",
      },
      {
        question: "How do you resolve a merge conflict?",
        answer:
          "By examining the conflicting sections Git marks in the file, manually choosing or combining the correct changes, then staging and committing the resolved file.",
      },
    ],
  },
  {
    slug: "postman",
    name: "Postman",
    category: "Tools & Testing",
    summary: "A tool for designing, testing, and documenting APIs.",
    experience:
      "I use Postman daily for API testing and to share request collections with teams during development.",
    interviewQuestions: [
      {
        question: "How do you use Postman beyond manually sending requests?",
        answer:
          "Through collections with pre-request scripts and tests, environment variables for different stages, and Newman for running collections in CI pipelines.",
      },
      {
        question: "What's the benefit of Postman environments?",
        answer:
          "They let you switch base URLs, tokens, and other variables between development, staging, and production without editing each request manually.",
      },
    ],
  },
  {
    slug: "swagger",
    name: "Swagger",
    category: "Tools & Testing",
    summary: "A specification and toolset (OpenAPI) for documenting REST APIs.",
    experience:
      "I document the APIs I build with Swagger/OpenAPI to give consumers a clear, interactive contract.",
    interviewQuestions: [
      {
        question: "What's the relationship between Swagger and OpenAPI?",
        answer:
          "OpenAPI is the specification format for describing REST APIs, and Swagger is the set of tools (like Swagger UI and Swagger Editor) built around that specification.",
      },
      {
        question: "Why document an API with Swagger/OpenAPI instead of a plain README?",
        answer:
          "It provides a machine-readable, interactive contract that can generate client SDKs, validate requests, and give consumers a testable UI, which plain docs can't do.",
      },
    ],
  },
  {
    slug: "rapidoc",
    name: "Rapidoc",
    category: "Tools & Testing",
    summary: "A web component for rendering interactive OpenAPI documentation.",
    experience:
      "I've used Rapidoc to render lightweight, embeddable API documentation directly from OpenAPI specs.",
    interviewQuestions: [
      {
        question: "How does Rapidoc differ from Swagger UI?",
        answer:
          "Rapidoc is a lightweight, framework-agnostic web component that renders OpenAPI docs with a different UI and smaller footprint, often preferred when embedding docs directly into a custom site.",
      },
      {
        question: "What's an advantage of using a web component like Rapidoc for API docs?",
        answer:
          "It can be dropped into any HTML page without a build step or framework dependency, making it easy to embed documentation anywhere.",
      },
    ],
  },
  {
    slug: "sourcetree",
    name: "Sourcetree",
    category: "Tools & Testing",
    summary: "A visual Git client for managing repositories and branches.",
    experience:
      "I've used Sourcetree to visualize complex branching and merge histories when working across larger teams.",
    interviewQuestions: [
      {
        question: "What's the benefit of using a visual Git client like Sourcetree over the command line?",
        answer:
          "It makes branch history, diffs, and merge conflicts easier to visualize for complex repositories, which can help newer team members or when reviewing tangled history.",
      },
      {
        question: "When might you still prefer the Git CLI over Sourcetree?",
        answer:
          "For scripting, automation, or advanced operations (like interactive rebase or cherry-picking across many commits) where precise command-line control is faster and more reliable.",
      },
    ],
  },
  {
    slug: "jest",
    name: "Jest",
    category: "Tools & Testing",
    summary: "A JavaScript testing framework focused on simplicity and built-in mocking.",
    experience: "I write unit and integration tests with Jest across my Node.js and React codebases.",
    interviewQuestions: [
      {
        question: "What's the difference between a unit test and an integration test in Jest?",
        answer:
          "A unit test isolates a single function or component (often mocking dependencies), while an integration test verifies that multiple units work correctly together, such as an API route hitting a real or in-memory database.",
      },
      {
        question: "How does Jest's mocking system help with testing?",
        answer:
          "It lets you replace real implementations (like API calls or modules) with controlled fakes, so tests run deterministically and don't depend on external systems.",
      },
    ],
  },
  {
    slug: "mocha",
    name: "Mocha",
    category: "Tools & Testing",
    summary: "A flexible JavaScript test framework often paired with assertion libraries like Chai.",
    experience:
      "I've used Mocha on earlier projects before standardizing most of my testing workflows around Jest.",
    interviewQuestions: [
      {
        question: "What's the difference between Mocha and Jest?",
        answer:
          "Mocha is a test runner that needs to be paired with separate assertion (like Chai) and mocking libraries, while Jest bundles assertions, mocking, and a test runner into a single all-in-one framework.",
      },
      {
        question: "Why might a team choose Mocha + Chai over Jest?",
        answer:
          "For more granular control over which assertion/mocking libraries to use, or when integrating with an existing test setup that already relies on Mocha's plugin ecosystem.",
      },
    ],
  },
];

export function getSkillFaqBySlug(slug: string) {
  return skillFaqs.find((skill) => skill.slug === slug);
}
