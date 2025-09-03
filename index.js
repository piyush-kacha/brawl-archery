// Wait for the Rive library to load
document.addEventListener("DOMContentLoaded", function () {
  // Check if Rive is loaded
  if (typeof rive === "undefined") {
    console.error("Rive library not loaded!");
    return;
  }

  console.log("Rive library loaded successfully:", rive);

  // ---------------------------------
  // The layout of the graphic will adhere to
  const layout = new rive.Layout({
    fit: rive.Fit.Contain, // Changed to Contain for better mobile responsiveness
    alignment: rive.Alignment.Center,
  });

  // ---------------------------------
  // HTML Canvas element to render to
  const riveCanvas = document.getElementById("rive-canvas");

  if (!riveCanvas) {
    console.error("Canvas element not found!");
    return;
  }

  console.log("Canvas element found:", riveCanvas);

  // Set initial canvas size based on artboard dimensions (700x956)
  function setCanvasSize() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const artboardWidth = 700;
    const artboardHeight = 956;

    // Calculate aspect ratio
    const artboardRatio = artboardWidth / artboardHeight;
    const windowRatio = windowWidth / windowHeight;

    let canvasWidth, canvasHeight;

    // Check if we're on mobile
    const isMobile = windowWidth <= 768;

    if (isMobile) {
      // Mobile: Stretch height to fill screen while maintaining width ratio
      if (windowRatio > artboardRatio) {
        // Mobile is wider than artboard - stretch height to fill screen
        canvasHeight = windowHeight * 0.95; // Use 95% of screen height
        canvasWidth = canvasHeight * artboardRatio;
      } else {
        // Mobile is taller than artboard - stretch height to fill screen
        canvasHeight = windowHeight * 0.95; // Use 95% of screen height
        canvasWidth = canvasHeight * artboardRatio;

        // If width exceeds screen, scale down proportionally
        if (canvasWidth > windowWidth * 0.95) {
          canvasWidth = windowWidth * 0.95;
          canvasHeight = canvasWidth / artboardRatio;
        }
      }
    } else {
      // Desktop: Use balanced approach
      if (windowRatio > artboardRatio) {
        // Window is wider than artboard - fit to height
        canvasHeight = Math.min(windowHeight * 0.9, artboardHeight);
        canvasWidth = canvasHeight * artboardRatio;
      } else {
        // Window is taller than artboard - fit to width
        canvasWidth = Math.min(windowWidth * 0.9, artboardWidth);
        canvasHeight = canvasWidth / artboardRatio;
      }
    }

    // Set canvas dimensions
    riveCanvas.width = canvasWidth;
    riveCanvas.height = canvasHeight;

    console.log(`Canvas size set to: ${canvasWidth}x${canvasHeight}`);
    console.log(
      `Device: ${
        isMobile ? "Mobile" : "Desktop"
      }, Window: ${windowWidth}x${windowHeight}`
    );
  }

  // Set initial size
  setCanvasSize();

  // ---------------------------------
  // Re-adjust the rendering surface if the window resizes
  window.addEventListener(
    "resize",
    () => {
      setCanvasSize();
      if (riveInstance) {
        riveInstance.resizeDrawingSurfaceToCanvas();
      }
    },
    false
  );

  // ---------------------------------
  // Cleanup Rive
  function cleanUpRive() {
    if (riveInstance) {
      riveInstance.cleanup();
    }
  }

  // -------------------------------------------------------
  // ---- [START - OPTION 1]
  // ---- LOCAL RIVE EXAMPLE
  // Loads a .riv file from local resources.
  // Set this as the src attribute when creating a new Rive instance.

  console.log("Creating Rive instance...");

  const riveInstance = new rive.Rive({
    // Load a local riv `clean_the_car.riv` or upload your own!
    src: "brawl_archery.riv", // Local file in same directory
    // Be sure to specify the correct state machine (or animation) name
    stateMachines: "State Machine 1", // Name of the State Machine to play
    canvas: riveCanvas,
    artboard: "Brawl Arrow",
    // artboard: "Artboard" // Optionally provide the artboard to display
    layout: layout, // This is optional. Provides additional layout control.
    autoplay: true,
    autoBind: true,
    onLoad: () => {
      console.log("Rive animation loaded successfully!");
      // Prevent a blurry canvas by using the device pixel ratio
      riveInstance.resizeDrawingSurfaceToCanvas();
      riveInstance.enableFPSCounter();
    },
    onError: (error) => {
      console.error("Error loading Rive animation:", error);
    },
    onStateChange: (event) => {
      console.log("State changed:", event);
    },
  });

  console.log("Rive instance created:", riveInstance);

  // ---- [END - OPTION 1]
  // ---- LOCAL RIVE EXAMPLE

  // -------------------------------------------------------
  // ---- [START - OPTION 2]
  // ---- HOSTED RIVE EXAMPLE
  // Use a string representing the URL where the .riv file is hosted.
  // Set this as the src attribute when creating a new Rive instance.

  // --[EXAMPLE FROM HERE]
  // const riveInstance = new rive.Rive({
  //   // Hosted .riv asset.
  //   src: "https://cdn.rive.app/animations/vehicles.riv",
  //   stateMachines: "bumpy",
  //   canvas: riveCanvas,
  //   autoplay: true,
  //   onLoad: () => {
  //     riveInstance.resizeDrawingSurfaceToCanvas();
  //   },
  // });
  // --[EXAMPLE TO HERE]

  // ---- [END - OPTION 2]
  // ---- HOSTED RIVE EXAMPLE

  // -------------------------------------------------------
  // ---- [START - OPTION 3]
  // ---- BUFFER RIVE EXAMPLE
  // Use the buffer attribute to load an ArrayBuffer when fetching a file
  // This is useful when reusing the same .riv file across multiple
  // Rive instances, allowing you to download the binary data only once,
  // or retrieving it in some other way.

  // --[EXAMPLE FROM HERE]
  // async function loadRiveFileBuffer(url) {
  //   return await (await fetch(new Request(url))).arrayBuffer();
  // }

  // async function bufferExample() {
  //   const buffer = await loadRiveFileBuffer(
  //     "https://cdn.rive.app/animations/vehicles.riv"
  //   );

  //   const riveInstance = new rive.Rive({
  //     // Buffer .riv asset.
  //     buffer: buffer,
  //     stateMachines: "bumpy",
  //     canvas: riveCanvas,
  //     autoplay: true,
  //     onLoad: () => {
  //       riveInstance.resizeDrawingSurfaceToCanvas();
  //     },
  //   });
  // }

  // bufferExample();
  // --[EXAMPLE TO HERE]

  // ---- [END - OPTION 3]
  // ---- BUFFER RIVE EXAMPLE

  // -------------------------------------------------------
  // ---- [START - OPTION 4]
  // ---- PARSED RIVE FILE EXAMPLE
  // Use the riveFile parameter to reuse a previously loaded (parsed) Rive runtime file object,
  // including any loaded assets. This is the most efficient option if the same Rive File is
  // used in multiple places on the same web page.

  // --[EXAMPLE FROM HERE]
  // async function loadRiveFile(url) {
  //   const buffer = await (await fetch(new Request(url))).arrayBuffer();
  //   const riveFile = new rive.RiveFile({
  //     src: "https://cdn.rive.app/animations/vehicles.riv",
  //   });
  //   await riveFile.init();
  //   return riveFile;
  // }

  // async function fileExample() {
  //   const riveFile = await loadRiveFile(
  //     "https://cdn.rive.app/animations/vehicles.riv"
  //   );

  //   const riveInstance = new rive.Rive({
  //     // File .riv asset.
  //     riveFile: riveFile,
  //     stateMachines: "bumpy",
  //     canvas: riveCanvas,
  //     autoplay: true,
  //     onLoad: () => {
  //       riveInstance.resizeDrawingSurfaceToCanvas();
  //     },
  //   });
  // }

  // fileExample();
  // --[EXAMPLE TO HERE]

  // ---- [END - OPTION 4]
  // ---- PARSED RIVE FILE EXAMPLE
});
