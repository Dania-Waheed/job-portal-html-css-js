const tableBody = document.getElementById('tableBody');
const searchInput = document.getElementById('searchInput');

function renderTable(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="17" class="empty">No records found!</td></tr>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  data.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.fname || ""}</td>
      <td>${item.dob || ""}</td>
      <td>${item.address1 || ""}</td>
      <td>${item.address2 || ""}</td>
      <td>${item.city || ""}</td>
      <td>${item.state || ""}</td>
      <td>${item.zip || ""}</td>
      <td>${item.email || ""}</td>
      <td>${item.contact || ""}</td>
      <td>${item.employer || ""}</td>
      <td>${item.role || ""}</td>
      <td>${item.sdate || ""}</td>
      <td>${item.edate || ""}</td>
      <td>${item.description || ""}</td>
      <td>${item.position || ""}</td>
      <td>${item.jdate || ""}</td>
      <td>${item.social || ""}</td>
    `;
    fragment.appendChild(row);
  });

  tableBody.appendChild(fragment);
}

// ✅ always read fresh from localStorage
function getRecords() {
  return JSON.parse(localStorage.getItem("formData")) || [];
}

// ✅ render fresh on page load
renderTable(getRecords());

// ✅ read fresh on every search
searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const filtered = getRecords().filter(item =>
    (item.fname || "").toLowerCase().includes(value) ||
    (item.email || "").toLowerCase().includes(value) ||
    (item.city || "").toLowerCase().includes(value) ||
    (item.contact || "").toLowerCase().includes(value)
  );

  renderTable(filtered);
});