let catatan = JSON.parse(localStorage.getItem("catatan")) || [];

function tampilkanCatatan() {
  const daftar = document.getElementById("daftarCatatan");
  daftar.innerHTML = "";

  catatan.forEach((isi, index) => {
    daftar.innerHTML += `
      <div class="catatan">
        <p>${isi}</p>
        <button class="hapus" onclick="hapusCatatan(${index})">Hapus</button>
      </div>
    `;
  });
}

function simpanCatatan() {
  const input = document.getElementById("inputCatatan");
  const isi = input.value.trim();

  if (isi === "") {
    alert("Catatan masih kosong!");
    return;
  }

  catatan.push(isi);
  localStorage.setItem("catatan", JSON.stringify(catatan));

  input.value = "";
  tampilkanCatatan();
}

function hapusCatatan(index) {
  catatan.splice(index, 1);
  localStorage.setItem("catatan", JSON.stringify(catatan));
  tampilkanCatatan();
}

tampilkanCatatan();