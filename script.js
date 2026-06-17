fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
  headers: {
    Authorization: "Basic " + btoa("coalition:skills-test")
  }
})
.then(res => res.json())
.then(data => {

  let selectedName = null;

  // Show patient details
  function showPatient(patient) {

    document.getElementById("patient-dashboard").innerHTML = `
      <div style="max-width:800px;">

        <!-- PROFILE HEADER -->
        <div style="text-align:center; margin-bottom:20px;">
          <img src="https://i.ibb.co/2kR5X6w/user.png"
               style="width:90px; height:90px; border-radius:50%;">
          <h2>${patient.name}</h2>
        </div>

        <!-- BASIC INFO -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:20px;">
          <div style="padding:10px; border:1px solid #ddd; border-radius:8px;">
            <b>Age</b><p>${patient.age}</p>
          </div>
          <div style="padding:10px; border:1px solid #ddd; border-radius:8px;">
            <b>Gender</b><p>${patient.gender}</p>
          </div>
          <div style="padding:10px; border:1px solid #ddd; border-radius:8px;">
            <b>Phone</b><p>${patient.phone}</p>
          </div>
          <div style="padding:10px; border:1px solid #ddd; border-radius:8px;">
            <b>Address</b><p>${patient.address}</p>
          </div>
        </div>

        <!-- CHART -->
        <div style="border:1px solid #ddd; padding:15px; border-radius:10px; margin-bottom:20px;">
          <h3>Blood Pressure Trend</h3>
          <canvas id="bpChart"></canvas>
        </div>

        <!-- DIAGNOSIS TABLE -->
        <div>
          <h3>Diagnosis History</h3>
          <table style="width:100%; border-collapse:collapse;">
            <tr style="background:#f0f0f0;">
              <th style="border:1px solid #ddd; padding:8px;">Date</th>
              <th style="border:1px solid #ddd; padding:8px;">Diagnosis</th>
              <th style="border:1px solid #ddd; padding:8px;">Status</th>
            </tr>
            <tr>
              <td style="border:1px solid #ddd; padding:8px;">2024-01</td>
              <td style="border:1px solid #ddd; padding:8px;">Hypertension</td>
              <td style="border:1px solid #ddd; padding:8px;">Stable</td>
            </tr>
            <tr>
              <td style="border:1px solid #ddd; padding:8px;">2023-10</td>
              <td style="border:1px solid #ddd; padding:8px;">Flu</td>
              <td style="border:1px solid #ddd; padding:8px;">Recovered</td>
            </tr>
          </table>
        </div>

      </div>
    `;

    renderChart();
  }

  // Chart
  function renderChart() {
    const ctx = document.getElementById("bpChart");

    if (!ctx) return;

    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
        datasets: [{
          label: "Blood Pressure",
          data: [120, 125, 118, 130, 122],
          borderColor: "blue",
          fill: false,
          tension: 0.3
        }]
      }
    });
  }

  // Patient list
  function renderList() {

    let listHTML = "";

    data.forEach(patient => {

      let isActive = patient.name === selectedName;

      listHTML += `
        <div onclick='selectPatient("${patient.name}")'
             style="
               cursor:pointer;
               padding:10px;
               margin:5px 0;
               border-radius:8px;
               background:${isActive ? "#dbeafe" : "white"};
               font-weight:${isActive ? "bold" : "normal"};
               box-shadow:0 1px 3px rgba(0,0,0,0.1);
             ">
          ${patient.name}
        </div>
      `;
    });

    document.getElementById("patient-list").innerHTML = `
      <h3>Patients</h3>
      ${listHTML}
    `;
  }

  // Click handler
  window.selectPatient = function(name) {
    selectedName = name;
    const patient = data.find(p => p.name === name);
    renderList();
    showPatient(patient);
  };

  // INIT
  renderList();
  showPatient(data[0]);

})
.catch(error => {
  console.log(error);
  document.getElementById("patient-dashboard").innerHTML =
    "Error loading data";
});
