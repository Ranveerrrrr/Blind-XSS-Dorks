# Blind XSS Dorks

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)
![Static Site](https://img.shields.io/badge/app-static%20site-informational)
![No Backend](https://img.shields.io/badge/backend-none-lightgrey)
![Authorized Testing](https://img.shields.io/badge/use-authorized%20testing%20only-red)
![GitHub repo size](https://img.shields.io/github/repo-size/Ranveerrrrr/Blind-XSS-Dorks)

Blind XSS Dorks is a small browser-based search launcher for bug bounty hunters, penetration testers, and security researchers. It helps find public forms and user-input surfaces where blind XSS issues are often discovered during authorized testing.

The tool does not scan, exploit, or submit payloads. It builds focused Google search queries for a target domain so you can quickly locate likely input points such as contact forms, feedback pages, support tickets, report forms, review forms, and similar workflows.

## What It Helps Find

Blind XSS is commonly triggered through input that is stored, reviewed, forwarded, or rendered later in an internal system. This project groups dorks around those higher-signal surfaces, including:

- Contact forms and contact pages
- Feedback and suggestion forms
- Support centers and support ticket flows
- Submit request and generic submission pages
- Abuse, bug, and report pages
- Attachment-enabled forms
- Job application and career forms
- Newsletter and registration forms
- Quote request, callback, testimonial, review, and rating forms

## Features

- Clean single-page interface
- Separate `index.html`, `styles.css`, and `script.js` files
- Category filters for faster template browsing
- Text search across templates
- Live query preview before opening Google
- Domain cleanup for `http://`, `https://`, `www.`, and paths
- Light and dark theme support
- Copy query button
- No backend and no dependencies

## Usage

1. Open `index.html` in a browser, or serve the folder with any static file server.
2. Enter a domain you are authorized to test, for example `example.com`.
3. Pick a dork template category or use the filter box.
4. Click a template to open the prepared Google search.
5. Review discovered pages manually and stay within the target program scope.

## Local Hosting

From the repository folder:

```bash
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

## Project Structure

```text
Blind-XSS-Dorks/
|-- index.html
|-- styles.css
|-- script.js
`-- README.md
```

## Responsible Use

Use this only on systems where you have explicit permission to test. The project is intended for reconnaissance and workflow discovery in bug bounty or authorized security assessment contexts. It is not a vulnerability scanner and does not prove the presence of blind XSS by itself.

## Disclaimer

This project is provided for educational and authorized security testing purposes only. You are responsible for following all applicable laws, program rules, and scope restrictions.
