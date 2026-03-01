# Playwright PDF Download Tests

This project contains **Playwright tests** that download PDF files from a web page, verify content, and generate HTML test reports.  
The tests can run **locally** or inside **Docker** for CI/CD environments.

---

## Features

- Headless or headed browser mode (configurable via `HEADLESS`)
- Download PDFs and save to a folder
- Extract PDF content for text verification
- Generate Playwright HTML reports
- Works consistently in local and Docker environments

---

## Project Structure
├─ fixtures/ # Playwright fixtures
├─ pages/ # Page objects
├─ tests/ # Test specifications
├─ helpers/ # Helper classes
├─ playwright-report/ # HTML reports
├─ package.json
├─ playwright.config.ts
├─ Dockerfile
└─ README.md

## Prerequisites
- Node.js 20+
- npm 9+

## Steps to run locally
- Clone the repo
### to install dependencies
- npm install


  | Variable       | Description                                 | Default       |
| -------------- | ------------------------------------------- | ------------- |
| `HEADLESS`     | Run tests in headless mode (`true`/`false`) | `true`        |
| `DOWNLOAD_DIR` | Directory to save downloaded PDFs           | `./downloads` |

## Running Tests Locally
### Headless (default)
npx playwright test

### Headed (browser visible)
HEADLESS=false npx playwright test

## Running Tests in Docker
### Build the Docker Image

docker build -t playwright-test .

### Run the Tests in Docker
docker run  -v $(pwd)/downloads:/app/downloads -v $(pwd)/reports:/app/playwright-report playwright-test

## Accessing the HTML Report
npx playwright show-report
