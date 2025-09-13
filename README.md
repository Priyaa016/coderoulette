# Spin Contest

## Overview
Spin Contest is an interactive web application that allows participants to register, take quizzes, and compete for prizes. The application consists of a backend server built with Node.js and Express, and a frontend developed using HTML and JavaScript.

## Project Structure
The project is organized into two main directories: `backend` and `frontend`.

### Backend
- **server.js**: Main entry point for the backend server. Sets up the Express application, connects to the database, and configures middleware and routes.
- **models/**: Contains the data models for the application.
  - **Participant.js**: Represents a participant in the contest with properties such as name, email, and score.
  - **QuizQuestion.js**: Represents a quiz question with properties for question text, options, and the correct answer.
  - **CodingProblem.js**: Represents a coding challenge with properties for problem statement and input/output specifications.
  - **Score.js**: Represents the score of a participant, including methods for calculating and updating scores.
- **routes/**: Contains the route definitions for handling HTTP requests.
  - **participants.js**: Routes related to participant registration and data retrieval.
  - **quiz.js**: Routes for fetching quiz questions and submitting answers.
  - **leaderboard.js**: Routes for fetching leaderboard data.

### Frontend
- **index.html**: Registration page for participants to sign up for the contest.
- **spin.html**: Spin wheel page where participants can spin to win prizes.
- **round1.html**: First round quiz page for answering questions.
- **round2.html**: Second round quiz page with additional questions.
- **leaderboard.html**: Displays the leaderboard showing participant scores.
- **thankyou.html**: Thank you page displayed after contest completion.
- **contestEnded.html**: Page displayed when the contest has ended.
- **js/**: Contains JavaScript files for frontend functionality.
  - **spin.js**: Handles the spin wheel functionality.
  - **quiz.js**: Manages quiz interactions, including fetching questions and submitting answers.
  - **leaderboard.js**: Displays and updates the leaderboard.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```
3. Set up the database connection in `server.js`.
4. Start the backend server:
   ```
   node server.js
   ```
5. Open the `frontend` directory and open `index.html` in a web browser to access the application.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.