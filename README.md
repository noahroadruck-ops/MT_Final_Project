# MovieTracker

## Project Description

MovieTracker is a web application that helps users keep 
track of movies they have watched or want to watch. It 
provides a simple way to organize movies in one convenient 
place. The application is designed for casual movie 
watchers and movie enthusiasts.

## Core Features

- Add movies with titles and genres.
- View saved movies.
- Mark movies as watched or unwatched.
- Rate movies.
- Delete movies.
- Save movie information using MongoDB.

## Live Application

https://movietracker-467298778119.us-central1.run.app

## Technology Stack

- Frontend: HTML, CSS, Bootstrap, and JavaScript
- Backend: Node.js and Express
- Database: MongoDB Atlas and Mongoose
- Containerization: Docker
- Hosting: Google Cloud Run
- Version Control: Git and GitHub
- Project Management: Jira
- Documentation: Confluence
- AI Tools: GitHub Copilot and ChatGPT

## Installation and Setup

1. Clone the GitHub repository.
2. Open the project folder in VS Code.
3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Create a .env file in the main project folder containing:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=8080
   ```

5. Start the application:

   ```bash
   npm start
   ```

6. Open http://localhost:8080 in a web browser.

## Docker

The application uses Docker to package the application 
and its dependencies into a container.

Build the Docker image:

```bash
docker build -t movietracker .
```

Run the Docker container:

```bash
docker run --rm -p 8080:8080 --env-file .env movietracker
```

The application can then be accessed at localhost:8080.

## Cloud Deployment

MovieTracker is deployed using Google Cloud Run. Google 
Cloud builds the application using its Dockerfile and 
runs the container online.

MongoDB connection credentials are configured separately 
in Google Cloud and are not included in the GitHub 
repository or Docker image.

## Git Workflow

Feature branches were used to develop different parts 
of the application.

- feature/add-movies
- feature/docker

Changes were committed with descriptive messages and 
merged into the main branch using pull requests.

## AI Assistance

GitHub Copilot and ChatGPT were used throughout the 
development process.

GitHub Copilot was used to assist with:

- Creating the initial project structure.
- Generating the frontend layout.
- Creating the Express backend.
- Implementing movie management functionality.
- Generating Docker configuration files.

ChatGPT was used to assist with:

- Planning the application.
- Creating prompts for GitHub Copilot.
- Installing dependencies.
- Troubleshooting MongoDB authentication.
- Resolving Google Cloud deployment issues.
- Understanding Git commands and pull requests.
- Writing project documentation.

### AI-Assisted Code Example

The following demonstrates the Express configuration 
used to support local development and cloud deployment:

```javascript
const PORT = process.env.PORT || 8080;
```

This allows the application to use the port provided 
by Google Cloud Run or default to port 8080 locally.

## Development Challenges

### MongoDB Authentication

The application initially failed to authenticate with 
MongoDB. This was resolved by correcting the database 
credentials in the environment variables.

### Google Cloud Permissions

The initial deployment failed because the Google Cloud 
service account did not have the required permissions.
This was resolved by assigning the Cloud Run Builder role.

### Cloud Database Connection

The deployed application initially could not connect 
to MongoDB because of network access restrictions. 
Adjusting the MongoDB network access settings allowed 
Google Cloud Run to connect successfully.

## Security

Database credentials are excluded from GitHub using 
.gitignore and from Docker using .dockerignore.

The database currently uses unrestricted IP access 
for the classroom demonstration. This is a temporary 
security limitation that should be addressed before 
production use.

The application does not currently have user accounts, 
so the watchlist is shared between users.

## Development Plan

### Sprint 1 - MVP Development

- [x] Create frontend.
- [x] Create backend.
- [x] Connect MongoDB.
- [x] Implement core movie management features.
- [x] Containerize the application.
- [x] Deploy to Google Cloud Run.

### Sprint 2 - Final Development

- [ ] Create automated tests.
- [ ] Configure GitHub Actions.
- [ ] Implement CI/CD.
- [ ] Fix remaining bugs.
- [ ] Complete final documentation.

## Project Status

The MVP has been developed and deployed to Google 
Cloud Run. The deployed application successfully 
connects to MongoDB.

Automated testing and CI/CD will be implemented during 
the next stage of development.

## Author

Noah Roadruck

Modern Technologies - Final Project