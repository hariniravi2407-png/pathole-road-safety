// IMAGE PREVIEW

const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");

photoInput.addEventListener("change", function () {

  const file = this.files[0];

  if (file) {

    preview.style.display = "block";

    preview.src = URL.createObjectURL(file);

  }

});



// GET LOCATION

function getLocation() {

  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

      function (position) {

        const latitude =
          position.coords.latitude;

        const longitude =
          position.coords.longitude;

        document.getElementById("location").innerHTML =
          `Latitude: ${latitude} <br>
           Longitude: ${longitude}`;

      },

      function () {

        alert("Unable to fetch location");

      }

    );

  }

  else {

    alert("Geolocation not supported");

  }

}



// SUBMIT REPORT

function submitReport() {

  const location =
    document.getElementById("location").innerText;

  const problem =
    document.getElementById("problem").value;

  const photo =
    document.getElementById("photo").files[0];



  // VALIDATION

  if (problem === "") {

    alert("Please describe the problem");

    return;

  }

  if (!photo) {

    alert("Please upload a photo");

    return;

  }



  // READ IMAGE

  const reader = new FileReader();

  reader.onload = function () {

    const report = {

      location: location,
      problem: problem,
      image: reader.result

    };



    // GET EXISTING REPORTS

    let reports =
      JSON.parse(localStorage.getItem("reports")) || [];



    // ADD NEW REPORT

    reports.push(report);



    // SAVE TO LOCAL STORAGE

    localStorage.setItem(
      "reports",
      JSON.stringify(reports)
    );



    // SUCCESS MESSAGE

    alert("Pothole Report Submitted Successfully 🚧");



    // CLEAR FORM

    document.getElementById("problem").value = "";

    document.getElementById("location").innerHTML =
      "Location not fetched";

    document.getElementById("photo").value = "";

    preview.style.display = "none";

  };



  // CONVERT IMAGE TO BASE64

  reader.readAsDataURL(photo);

}