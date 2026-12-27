# QR Code Generator

A simple and responsive QR Code Generator built using HTML, CSS, and JavaScript.

Users can enter text or a website URL, choose a QR code size, generate a QR code, preview it, and download it as a PNG image.

## Features

- Generate QR codes from text or URLs
- Choose small, medium, or large QR code size
- Preview the generated QR code
- Download the QR code as a PNG image
- Clear the input field
- Basic input validation and status messages
- Responsive design for mobile and desktop screens

## Technologies Used

- HTML5
- CSS3
- JavaScript
- QRServer API

## Run the Project

1. Clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Enter text or a URL and click **Generate QR Code**.

An internet connection is required because QR images are generated using the QRServer API.

## Project Files

- `index.html` — page structure
- `style.css` — layout and styling
- `script.js` — QR generation and download logic

## Privacy Note

The entered text or URL is sent to the QRServer API to generate the image. Do not enter passwords, private tokens, or confidential information.
