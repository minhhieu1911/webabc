function update(previewPic) {

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML = previewPic.alt;

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

}

function undo() {

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML = "Di chuột vào một hình ảnh bên dưới để hiển thị ở đây.";

    imageDiv.style.backgroundImage = "";

}