// const signupForm = document.getElementById("signupForm");

// signupForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     alert("Signup Successfully!");
// });
// const signupForm = document.getElementById("signupForm");

// signupForm.addEventListener("submit", function (e) {

//     e.preventDefault();

//     const toastElement = document.getElementById("liveToast");

//     const toast = new bootstrap.Toast(toastElement);

//     toast.show();

// });


const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const toastElement = document.getElementById("liveToast");

    const toast = new bootstrap.Toast(toastElement);

    toast.show();

});