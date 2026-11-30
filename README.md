# CAteriNgz: Catering Website

A static website for a fictional Japanese bento catering business, built with
plain HTML, CSS and JavaScript (no frameworks). It has a home page with the
menu, testimonials and story, plus login and register pages with client-side
form validation.

![Home page](docs/home.png)

## Pages

- **Home** (`index.html`): hero, six-item bento menu, customer testimonials,
  About Us and opening hours, with in-page navigation.
- **Login** (`login.html`): checks the email format and that a password is
  entered, then goes to the home page.
- **Register** (`register.html`): checks the email format and that both
  passwords match, then goes to the login page.

<p>
  <img src="docs/login.png" alt="Login page" width="49%">
  <img src="docs/full-page.png" alt="Full home page" width="24%">
</p>

The business, menu, testimonials and story are sample content for the design.
Login and register only validate the form in the browser; there is no
backend.

## Project structure

```
index.html            Home page
login.html            Login page
register.html         Register page
styles.css            All styles
catering.js           Login and register form validation
ASSET/                Images and icons
design/catering.fig   Original Figma design
```

## Running

Open `index.html` in a browser. No build step or server is needed.
