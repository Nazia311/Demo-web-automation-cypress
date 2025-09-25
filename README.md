# Cypress E2E Testing Project

This project is an end-to-end (E2E) testing suite built with [Cypress](https://www.cypress.io/) to test web application functionalities such as user signup, login, logout, board creation, list management, and board deletion.

## Features
- User signup and login tests
- Board creation and deletion tests
- List addition and deletion tests
- User logout functionality

## Prerequisites
Before running this project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Cypress](https://www.cypress.io/) (installed via `npm`)

## Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   npm install
   npx cypress open
   #Run tests in headless mode:npx cypress run