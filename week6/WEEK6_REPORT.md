# CareerBridge: Final Web Development Project Report

## Project Title

CareerBridge

## Project Objective

CareerBridge is designed to help students and recent graduates discover internships and entry-level opportunities in a clear, accessible interface.

## Project Overview

CareerBridge presents recommended opportunities, category browsing, keyword and location search, saved-job actions, hiring partners, career resources, and an interest form. The project uses semantic HTML5, responsive CSS3, and JavaScript to provide a functional experience across desktop, tablet, and mobile devices.

## Technologies Used

HTML5, CSS3, JavaScript, Git, GitHub, and GitHub Pages.

## Main Features

The website includes responsive navigation, dynamic opportunity cards, category filtering, keyword and location search, save-job buttons, company and resource sections, and form validation. JavaScript opportunity data is stored in an array of objects and rendered into the DOM.

## JavaScript and Web Concepts

The project applies variables, functions, arrow functions, arrays, objects, conditional statements, array filtering and mapping, DOM selection and creation, dynamic content updates, form and button events, keyboard-accessible controls, Flexbox, Grid, the box model, and media queries.

## Git and GitHub

The project is maintained in a Git repository with meaningful commits. Git commands used include `git init`, `git status`, `git add`, `git commit`, `git log`, and `git push`. The repository should be public and GitHub Pages should publish the repository root.

## Screenshots

Add desktop, tablet, and mobile screenshots of the homepage and filtering/form interactions to the project folder or report. The previous project report contains additional presentation material.

## Repository and Live Website

- GitHub Repository Link: https://github.com/gaonkardiksha06/Internova-Web-Development
- Live GitHub Pages Link: _Enable GitHub Pages, then add the deployed URL_

## Challenges Faced

A key challenge was keeping filtering behavior predictable when category, keyword, and location criteria were combined. This was addressed by centralizing filtering in one function and using opportunity object properties for matches. Another challenge was updating cards without losing save state; a JavaScript `Set` now tracks saved opportunity IDs.

## Solutions Implemented

Opportunity objects are rendered dynamically, search and category controls share centralized filtering, DOM events manage saved jobs and form interactions, and responsive CSS reorganizes navigation and content for smaller screens.

## Key Learnings

This project strengthened understanding of responsive layout, semantic structure, JavaScript state, array/object processing, DOM events, form validation, Git history, and deployment readiness.

## Future Improvements

Future improvements include backend authentication, real opportunity data, persistent saved jobs, account applications, pagination, advanced sorting, automated tests, and accessibility auditing.
