function cekLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Username dan password wajib diisi!");
    } else {
        alert("Data login sudah lengkap!");
    }
}

function cekRegister() {
    let nama = document.getElementById("nama_lengkap").value;
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let konfirmasiPassword = document.getElementById("konfirm_password").value;
    let kelas = document.getElementById("kelas").value;
    let alamat = document.getElementById("alamat").value;    

    if (nama === "" || username === "" || email === "" || password === "" || alamat === "") {
        alert("Semua data wajib diisi!");
    }else if (password !== konfirmasiPassword) {
        alert("Password dan konfirmasi password tidak sama!");
    }else if (password.length < 8) {
        alert("Password harus 8 karakter!");
    }else if (kelas === "") {
        alert("Pilih kelas anda!");
    }else {
        alert("Data pendaftaran sudah lengkap!");
    }
}

function tampilkanPesan() {
    alert("Selamat belajar JavaScript!");
}

let nilai = 75;

if (nilai >= 75) {
    alert("Lulus");
} else {
    alert("Belum Lulus");
}

