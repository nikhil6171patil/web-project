function generateQRCode() {
  const link = document.getElementById("linkInput").value.trim();
  const qrImage = document.getElementById("qrImage");

  if (!link) {
    alert("Please enter a valid link.");
    return;
  }

  const encodedLink = encodeURIComponent(link);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodedLink}&size=200x200`;

  qrImage.src = qrUrl;
}