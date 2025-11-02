const button = document.querySelector("#btn");

const socialButton = document.querySelector(".share-icon");

const profile = document.querySelector(".last-container");

const socialIcons = document.querySelector(".active-container");

const dekstopShareIcons = document.querySelector(".dekstop-share-container");

const media = window.matchMedia("(max-width:992px)");

button.addEventListener("click", () => {
  if (window.matchMedia("(max-width:992px)").matches) {
    profile.style.display = "none";
    socialIcons.style.display = "flex";
  } else {
    dekstopShareIcons.style.display = "flex";
  }
});

socialButton.addEventListener("click", () => {
  socialIcons.style.display = "none";
  profile.style.display = "flex";
});

function screenChange(size) {
  if (size.matches) {
    dekstopShareIcons.style.display = "none";
  } else {
    socialIcons.style.display = "none";
    profile.style.display = "flex";
  }
}

screenChange(media);

media.addEventListener("change", screenChange);
