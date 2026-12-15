# MovieTracker

## Project Description

MovieTracker is a web application that allows users to keep
track of movies they have watched or want to watch. It provides
a simple way for casual movie watchers and movie enthusiasts
to organize their movie watchlist.

## Features

### Core Features
- Add movies with titles and genres.
- View saved movies.
- Mark movies as watched or unwatched.
- Rate movies.
- Delete movies.
- Save movie information using MongoDB.

### Additional Features
- Search movies by title.
- Filter movies by watched or unwatched status.
- Display total, watched, and unwatched movie counts.
- Improved user interface and usability.

## Live Application

https://movietracker-467298778119.us-central1.run.app

## Technology Stack

- Frontend: HTML, CSS, Bootstrap, and JavaScript
- Backend: Node.js and Express
- Database: MongoDB Atlas and Mongoose
- Testing: Jest and Supertest
- Containerization: Docker
- Hosting: Google Cloud Run
- CI/CD: GitHub Actions
- Version Control: Git and GitHub
- Project Management: Jira
- Documentation: Confluence
- AI Tools: GitHub Copilot and ChatGPT

## Application Architecture

The frontend uses HTML, CSS, Bootstrap, and JavaScript
to display the application and handle user interactions.
JavaScript communicates with the Express backend using
API requests. MongoDB stores movie information.

Docker packages the application and its dependencies.
Google Cloud Run hosts the containerized application,
while GitHub Actions automates testing and deployment.

These technologies were chosen to keep the application
simple while demonstrating modern development practices.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/noahroadruck-ops/MT_Final_Project.git
   ```

2. Open the project directory:

   ```bash
   cd MT_Final_Project
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a .env file in the main project folder:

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

Build the Docker image:

```bash
docker build -t movietracker .
```

Run the Docker container:

```bash
docker run --rm -p 8080:8080 --env-file .env movietracker
```

The application can be accessed locally at
http://localhost:8080 while the container is running.

## Automated Testing

Jest and Supertest are used to test the application's
core API functionality.

Run automated tests using:

```bash
npm test
```

The five automated tests cover:

- Retrieving movies.
- Adding movies.
- Rejecting invalid movie input.
- Updating movies.
- Deleting movies.

All five tests passed during development. MongoDB
operations are mocked during testing to prevent changes
to production data.

## CI/CD Pipeline

GitHub Actions automatically tests and deploys
the application.

The workflow is located at:

.github/workflows/ci-cd.yml

The pipeline performs the following steps:

1. Detects code pushes and pull requests.
2. Installs dependencies.
3. Runs automated tests.
4. Authenticates with Google Cloud for deployment.
5. Builds and deploys a new container revision.
6. Verifies the new revision.
7. Routes traffic to the verified application.

Deployment only occurs when changes reach the main
branch and all automated tests pass.

Workload Identity Federation allows GitHub Actions
to securely authenticate with Google Cloud without
permanent service account keys.

## Deployment Safety and Rollback

New Cloud Run revisions are initially deployed without
receiving live traffic. The workflow verifies the movie
API before directing traffic to the new revision.

If verification fails, the previous working revision
continues serving users.

Previous revisions can also be restored through
Google Cloud Run's revision and traffic settings.

## Git Workflow

Feature branches and pull requests were used throughout
development instead of developing directly on main.

Development branches include:

- feature/add-movies
- feature/docker
- feature/testing
- feature/cicd
- fix/deployment-verification
- feature/movie-enhancements

Descriptive commit messages were used to document
development progress. Automated tests and code review
helped verify changes before deployment.

## AI Assistance

GitHub Copilot and ChatGPT were used throughout all
three development sprints.

### GitHub Copilot

- Created the initial project structure.
- Generated frontend and backend code.
- Implemented movie management features.
- Generated Docker configuration.
- Created automated tests.
- Created GitHub Actions workflows.
- Implemented search, filtering, and statistics.
- Assisted with debugging.

### ChatGPT

- Assisted with project planning.
- Generated Jira user stories and acceptance criteria.
- Created prompts for GitHub Copilot.
- Explained Git commands and pull requests.
- Helped troubleshoot MongoDB authentication.
- Helped resolve Google Cloud permissions.
- Guided Workload Identity Federation configuration.
- Helped debug automated deployment.
- Assisted with project documentation.

### AI-Assisted Code Example

An example of AI-assisted configuration is using an
environment variable to support local development
and Google Cloud Run:

```javascript
const PORT = process.env.PORT || 8080;
```

AI-assisted code was reviewed and tested during
development.

## Development Challenges

### MongoDB Authentication

The application initially failed to authenticate with
MongoDB. This was resolved by correcting the database
credentials in the environment variables.

### Google Cloud Permissions

The initial deployment failed because the build service
account lacked the required permissions. Assigning the
Cloud Run Builder role resolved this issue.

### Cloud Database Connection

MongoDB network access restrictions initially prevented
the deployed application from saving movies. Adjusting
the network access settings allowed the cloud application
to connect successfully.

### Automated Deployment Verification

The initial automated deployment created a Cloud Run
revision but failed to retrieve its verification URL.
The workflow was corrected using AI assistance, allowing
automatic deployment to complete successfully.

## Security and Limitations

- Database credentials are stored in environment variables.
- Sensitive files are excluded using .gitignore and
  .dockerignore.
- GitHub Actions uses Workload Identity Federation.
- Automated tests do not modify production data.
- New cloud revisions are verified before receiving traffic.

MongoDB currently allows unrestricted IP access for
classroom demonstration purposes. This is a security
limitation that should be addressed before production use.

The application does not include individual user accounts,
so the watchlist is shared between users.

## Project Management

Jira was used to organize epics, user stories, subtasks,
acceptance criteria, and development sprints. Confluence
was used to document project decisions, challenges,
progress, and retrospectives.

### Sprint 1 - MVP Development

- Developed core movie management functionality.
- Connected the application to MongoDB.
- Containerized the application.
- Deployed the application to Google Cloud Run.

### Sprint 2 - Production Ready

- Created five automated tests.
- Configured GitHub Actions.
- Configured secure cloud authentication.
- Implemented automatic deployment.
- Added deployment safety checks.

### Sprint 3 - Feature Implementation

- Implemented movie search.
- Added watched and unwatched filtering.
- Added movie statistics.
- Improved the user interface.
- Updated project documentation.

## Project Retrospective

This project demonstrated how modern software development
tools can be integrated into a working web application.

AI tools helped reduce development time and troubleshoot
technical problems. Jira and Confluence helped organize
the development process, while Docker and GitHub Actions
made deployment more consistent and reliable.

The most challenging parts of development were cloud
permissions, database connectivity, and automated
deployment configuration.

Future improvements could include individual users
accounts, more restrictive database network access,
movie posters, and integration with a movie information API.

## Project Status

The final MovieTracker application has been developed
and deployed to Google Cloud Run with automated testing,
CI/CD, and additional movie management features.

## Author

Noah Roadruck

Modern Technologies - Final Project