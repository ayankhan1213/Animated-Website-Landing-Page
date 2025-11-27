gsap.from("header .lft", {
    opacity: 0,
    duration: 0.5,
    delay: 0.2,
    scale: 1,
    stagger: 0.5

})

gsap.from("header .rgt", {
    opacity: 0,
    duration: 0.5,
    delay: 0.4,
    y: -30,
    stagger: 1

})

var tl = gsap.timeline()

tl.from("nav .left", {
    opacity: 0,
    x: -30,
    delay: 0.6

})

tl.from("nav .center", {
    opacity: 0,
    scale: 1.2,
    delay: 0.4

})

tl.from("nav .right", {
    opacity: 0,
    x: 30,
    delay: 0.2

})

gsap.from("nav .mobileView", {
    opacity: 0,
    x: 10,
    duration: 0.3,
    delay: 1


})

let mm = gsap.matchMedia();

mm.add("(max-width: 768px)", () => {
  gsap.from(".cont .page1", {
    duration: 1,
    delay: 0.3,
    x:-1400,
    scrollTrigger: {
      trigger: ".cont .page1",
      start: "top 75%",
      end: "bottom 70%",
      scrub: 0.5,
    }
  });

  gsap.from(".cont .page2", {
    duration: 1,
    delay: 0.3,
    x: 150,
    scrollTrigger: {
      trigger: ".cont .page2",
      start: "top 85%",
      end: "bottom 70%",
      scrub: 0.5,
      toggleActions: "play none none reverse",
    }
  });
  
});

mm.add("(min-width: 769px)", () => {
  gsap.from(".cont .page1", {
    duration: 1,
    delay: 0.5,
    x: -400,
    opacity: 0,
    scrollTrigger: {
      trigger: ".cont .page1",
      start: "top 80%",
      end: "bottom 60%",
      scrub: 1,
      toggleActions: "play none none reverse",
    }
  });

  gsap.from(".cont .page2", {
    duration: 1,
    delay: 0.5,
    x: 400,
    opacity: 0,
    scrollTrigger: {
      trigger: ".cont .page2",
      start: "top 80%",
      end: "bottom 60%",
      scrub: 1,
      toggleActions: "play none none reverse",
    }
  });
});


mm.add("(min-width: 769px)", () => {
  gsap.from(".cont1 #box1", {
    duration: 1,
    delay: 0.5,
    x: -400,
    opacity: 0,
    scrollTrigger: {
      trigger: ".cont1 #box1",
      start: "top 80%",
      end: "bottom 90%",
      scrub: 1,
      toggleActions: "play none none reverse",
    }
  });

  gsap.from(".cont1 #box2", {
    duration: 1,
    delay: 0.5,
    y: 40,
    opacity: 0,
    scrollTrigger: {
      trigger: ".cont1 #box2",
      start: "top 80%",
      end: "bottom 90%",
      scrub: 1,
      toggleActions: "play none none reverse",
    }
  });
   gsap.from(".cont1 #box3", {
    duration: 1,
    delay: 0.5,
    x: 400,
    opacity: 0,
    scrollTrigger: {
      trigger: ".cont1 #box3",
      start: "top 80%",
      end: "bottom 90%",
      scrub: 1,
      toggleActions: "play none none reverse",
    }
  });
});





mm.add("(max-width: 768px)", () => {
  gsap.from(".cont1 #box1", {
    duration: 1,
    delay: 0.3,
    scale:1,
    scrollTrigger: {
      trigger: ".cont #box1",
      start: "top 75%",
      end: "bottom 70%",
      scrub: 0.5,
    }
  });

  gsap.from(".cont1 #box2", {
    duration: 1,
    delay: 0.3,
    x: 150,
    scrollTrigger: {
      trigger: ".cont1 #box2",
      start: "top 85%",
      end: "bottom 70%",
      scrub: 0.5,
    }
  });
    gsap.from(".cont1 #box3", {
    duration: 1,
    delay: 0.3,
    x: 150,
    scrollTrigger: {
      trigger: ".cont1 #box3",
      start: "top 85%",
      end: "bottom 70%",
      scrub: 0.5,
    }
  });
  
});


