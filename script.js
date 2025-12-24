function hideAll() {
    document.querySelectorAll('.card-box,.form').forEach(el => el.classList.add('hidden'));
}

function showLogin() {
    hideAll();
    document.getElementById('loginCards').classList.remove('hidden');
}

function showSignup() {
    hideAll();
    document.getElementById('signupCards').classList.remove('hidden');
}

function openStudentLogin() {
    hideAll();
    document.getElementById('studentLogin').classList.remove('hidden');
}

function openMentorLogin() {
    hideAll();
    document.getElementById('mentorLogin').classList.remove('hidden');
}

function openStudentSignup() {
    hideAll();
    document.getElementById('studentSignup').classList.remove('hidden');
}

function openMentorSignup() {
    hideAll();
    document.getElementById('mentorSignup').classList.remove('hidden');
}
