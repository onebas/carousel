import "./styles.css";


const carouselContainers = document.querySelectorAll(".carousel-container");

for(let carouselContainer of carouselContainers){
    
    const carousel = carouselContainer.querySelector(".carousel")
    const firstImage = carouselContainer.querySelector(".carousel > img");
    const imageWidth = firstImage.naturalWidth;
    carouselContainer.setAttribute("style", `width: ${imageWidth}px`);
    carousel.setAttribute("style", "right: 0");

    const rightButton = carouselContainer.querySelector(".carousel-right-button");
    const leftButton = carouselContainer.querySelector(".carousel-left-button");

    if(rightButton){
        rightButton.addEventListener("click", () => goRight(imageWidth, carousel));
    }
    if(leftButton){
        leftButton.addEventListener("click", () => goLeft(imageWidth, carousel));   
    }

}

function goRight(imageWidth, carousel){
    const currentOrientation = Number.parseInt(carousel.style.right);
    console.log(currentOrientation);
    if(currentOrientation < imageWidth){
        carousel.setAttribute("style", `right: ${imageWidth}px`);
    }
    else if(currentOrientation < 2*imageWidth){
        carousel.setAttribute("style", `right: ${2*imageWidth}px`);
    }
    else{
        carousel.setAttribute("style", `right: 0`);
    }
}

function goLeft(imageWidth, carousel){
    const currentOrientation = Number.parseInt(carousel.style.right);
    console.log(currentOrientation);
    if(currentOrientation>=2*imageWidth){
        carousel.setAttribute("style", `right: ${imageWidth}px`);
    }
    else if(currentOrientation>=imageWidth){
        carousel.setAttribute("style", `right: 0px`);
    }
    else{
        carousel.setAttribute("style", `right: ${2*imageWidth}px`);
    }
}