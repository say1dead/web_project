function openModal(imageNumber, folder) {
  const modalImage = document.getElementById("modal-image");
  modalImage.src = `../images/${folder}/image${imageNumber}.png`;

  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
