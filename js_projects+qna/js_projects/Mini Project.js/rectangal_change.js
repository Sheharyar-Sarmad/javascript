let rectangular = document.querySelector("#center");

rectangular.addEventListener("mousemove", function(details) {
  let rectLocation = rectangular.getBoundingClientRect();
  let insideRectVal = details.clientX - rectLocation.left;

  if (insideRectVal < rectLocation.width / 2) {
    let redColor = gsap.utils.mapRange(
      0,
      rectLocation.width / 2,
      255,
      0,
      insideRectVal
    );

    gsap.to(rectangular, {
      backgroundColor: `rgb(${redColor}, 0, 0)`,
      ease: "power4.out",
      duration: 0.2
    });
  } else {
    let blueColor = gsap.utils.mapRange(
      rectLocation.width / 2,
      rectLocation.width,
      0,
      255,
      insideRectVal
    );

    gsap.to(rectangular, {
      backgroundColor: `rgb(0, 0, ${blueColor})`,
      ease: "power4.out",
      duration: 0.2
    });
  }
});
