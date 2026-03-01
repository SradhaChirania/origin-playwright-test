# Use official Playwright image with Node 20
FROM mcr.microsoft.com/playwright:v1.43.0-focal

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the app
COPY . .

# Give permission to Playwright to run browsers
RUN npx playwright install --with-deps

# Create downloads folder (parameterized if needed)
ENV DOWNLOAD_DIR=/app/downloads
ENV HEADLESS=true
RUN mkdir -p $DOWNLOAD_DIR

# Default command to run tests
CMD ["npx", "playwright", "test"]