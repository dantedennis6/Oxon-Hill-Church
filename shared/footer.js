/* ======================================
   OXON HILL CHURCH OF CHRIST
   SHARED WEBSITE FOOTER JAVASCRIPT

   RESPONSIBILITIES:

   1. LOAD footer.html INTO EACH PAGE
   2. AUTOMATICALLY UPDATE COPYRIGHT YEAR
   3. HANDLE FOOTER LOADING ERRORS
   4. SUPPORT FOLDER-BASED WEBSITE PAGES
====================================== */

(function () {

  "use strict";


  /* ======================================
     LOCATE SHARED FOOTER FILE

     LOAD FOOTER.HTML FROM THE SAME
     DIRECTORY AS FOOTER.JS
  ====================================== */

  const footerFile = new URL(
    "./footer.html",
    document.currentScript.src
  );


  /* ======================================
     LOAD SHARED WEBSITE FOOTER
  ====================================== */

  async function loadFooter() {

    const footerContainer =
      document.getElementById("footer-container");

    if (!footerContainer) {

      return;

    }

    try {

      /* LOAD SHARED FOOTER HTML */

      const response = await fetch(footerFile, {
        cache: "no-cache"
      });

      if (!response.ok) {

        throw new Error(
          "Unable to load footer.html. Status: " +
          response.status
        );

      }

      const footerHTML =
        await response.text();


      /* INSERT FOOTER INTO THE PAGE */

      footerContainer.innerHTML =
        footerHTML;


      /* AUTOMATIC COPYRIGHT YEAR */

      const currentYear =
        footerContainer.querySelector(
          "#current-year"
        );

      if (currentYear) {

        currentYear.textContent =
          new Date().getFullYear();

      }

    } catch (error) {

      /* FOOTER LOADING ERROR */

      console.error(
        "The shared website footer could not be loaded:",
        error
      );

      footerContainer.textContent =
        "The website footer is temporarily unavailable.";

    }

  }


  /* ======================================
     INITIALIZE SHARED FOOTER

     WAIT UNTIL THE PAGE IS READY
  ====================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      loadFooter,
      { once: true }
    );

  } else {

    loadFooter();

  }

})();
