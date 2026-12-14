// The following constants refer to the tab buttons in the html

const HOME_BTN = document.getElementById('home-btn');
const SKILLS_BTN = document.getElementById('skills-btn');
const PROJECTS_BTN = document.getElementById('projects-btn');
const RESUME_BTN = document.getElementById('resume-btn');
const REFLECTION_BTN = document.getElementById('reflection-btn');


// Add event listeners to the buttons

HOME_BTN.addEventListener('click', () => {showTab('home')});
SKILLS_BTN.addEventListener('click', () => {showTab('skills')});
PROJECTS_BTN.addEventListener('click', () => {showTab('projects')});
RESUME_BTN.addEventListener('click', () => {showTab('resume')});
REFLECTION_BTN.addEventListener('click', () => {showTab('reflection')});


// Shows one section of the page and hides the others
// TabName is a string with the id of the section to show, for example 'home'
function showTab(tabName) {
    const SECTIONS = document.querySelectorAll('.panel');
    const TABS = document.querySelectorAll('.tab');

    // Hide every section and take the underline off every tab
    for (let i = 0; i < SECTIONS.length; i++) {
        SECTIONS[i].classList.remove('active');
    }
    for (let i = 0; i < TABS.length; i++) {
        TABS[i].classList.remove('active');
    }

    // Show the chosen section and underline its tab
    document.getElementById(tabName).classList.add('active');
    document.getElementById(tabName + '-btn').classList.add('active');

    // Go back to the top of the page
    window.scrollTo(0, 0);
}
