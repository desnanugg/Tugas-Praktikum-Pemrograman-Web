function kirimPesan() {
  const nama = document.getElementById('nama').value.trim();
  const pesan = document.getElementById('pesan').value.trim();

  if (nama === '' || pesan === '') {
    alert('Harap isi semua kolom sebelum mengirim!');
  } else {
    alert(`Terima kasih, ${nama}! Pesanmu telah dikirim.`);
    document.getElementById('formKontak').reset();
  }
}
