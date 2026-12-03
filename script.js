
function showMessage() {
    alert("Welcome to Smart Education Portal!");
}

function selectCourse(courseName) {

    // Selected course save செய்ய
    localStorage.setItem("selectedCourse", courseName);

    // Confirmation message
    alert("Congratulations! You selected " + courseName);
}
