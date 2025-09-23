# API Testing Tool

A modern, responsive web application built with React and Vite for testing REST APIs. This tool allows you to make HTTP requests, measure response times, view formatted responses, and maintain a history of your API calls.

## Features

### Core Functionality
- **Multiple HTTP Methods**: Support for GET, POST, PUT, DELETE, PATCH, HEAD, and OPTIONS requests
- **Custom Headers**: Add any headers needed for authentication or content negotiation
- **Request Body**: Send JSON or text data with POST, PUT, and PATCH requests
- **Response Time Measurement**: Precise timing for performance analysis
- **Formatted Response Display**: Syntax-highlighted JSON responses with proper formatting
- **Error Handling**: Clear error messages and status codes for failed requests

### User Experience
- **Request History**: Automatically saves the last 10 API calls for easy replay
- **One-click Replay**: Click any history item to reload the request parameters
- **Real-time Loading States**: Visual feedback during request processing
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

### Technical Features
- **CORS Handling**: Built-in support for cross-origin requests
- **Content Type Detection**: Automatic handling of JSON and text responses
- **Status Code Indicators**: Color-coded success/error status badges
- **Timestamp Tracking**: Records when each request was made
- **Header Display**: Shows both request and response headers

## Getting Started

### Prerequisites
- Node.js (version 20.19+ or 22.12+ recommended)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd my-react-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Usage

### Making API Requests

1. **Select HTTP Method**: Choose from GET, POST, PUT, DELETE, PATCH, HEAD, or OPTIONS
2. **Enter URL**: Input the complete API endpoint URL
3. **Add Headers** (optional): Include authentication tokens, content types, or custom headers
   - Format: One header per line as `Key: Value`
   - Example:
     ```
     Authorization: Bearer your-token-here
     Content-Type: application/json
     ```
4. **Request Body** (for POST/PUT/PATCH): Add JSON or text data
5. **Send Request**: Click "Send Request" to execute the API call

### Viewing Responses

- **Status Code**: Color-coded badge showing success (green) or error (red)
- **Response Time**: Precise timing in milliseconds
- **Headers**: All response headers in formatted JSON
- **Body**: Formatted response data with syntax highlighting
- **Timestamp**: When the request was executed

### Using Request History

- **Automatic Saving**: Last 10 requests are automatically saved
- **Quick Replay**: Click any history item to reload its parameters
- **Clear History**: Use the "Clear History" button to remove all saved requests

## Example API Calls

### JSONPlaceholder (Test API)
**GET Request:**
- URL: `https://jsonplaceholder.typicode.com/posts/1`
- Method: GET

**POST Request:**
- URL: `https://jsonplaceholder.typicode.com/posts`
- Method: POST
- Headers: `Content-Type: application/json`
- Body:
  ```json
  {
    "title": "Test Post",
    "body": "This is a test post",
    "userId": 1
  }
  ```

### HTTPBin (HTTP Testing Service)
**GET with Delay:**
- URL: `https://httpbin.org/delay/2`
- Method: GET
- Tests response time measurement

**POST with Custom Headers:**
- URL: `https://httpbin.org/post`
- Method: POST
- Headers:
  ```
  Content-Type: application/json
  X-Custom-Header: MyValue
  ```
- Body: `{"message": "Hello from API tester!"}`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## Technology Stack

- **React 19.1.1** - Modern React with latest features
- **Vite 7.1.7** - Fast build tool and development server
- **ESLint** - Code linting and quality assurance
- **Modern CSS** - Responsive design with CSS Grid and Flexbox
- **Fetch API** - Native browser API for HTTP requests

## Browser Compatibility

This application works in all modern browsers that support:
- ES6+ JavaScript features
- Fetch API
- CSS Grid and Flexbox

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## License

This project is open source and available under the MIT License.