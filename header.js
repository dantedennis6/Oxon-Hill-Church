/* =========================================
   OXON HILL CHURCH OF CHRIST

   SHARED WEBSITE HEADER
   HEADER.JS

   HANDLES HEADER LOADING,
   ACTIVE NAVIGATION AND MOBILE MENU
========================================= */

(function () {

  "use strict";


  /* =========================================
     LOCATE SHARED HEADER FILE

     USE THE LOCATION OF HEADER.JS
     TO FIND HEADER.HTML
  ========================================= */

  const headerFile = new URL(
    "./header.html",
    document.currentScript.src
  );


  /* =========================================
     LOAD SHARED WEBSITE HEADER
  ========================================= */

  async function loadSharedHeader() {

    const headerContainer =
      document.getElementById("header-container");


    if (!headerContainer) {
      return;
    }


    try {

      const response = await fetch(headerFile);

      if (!response.ok) {

        throw new Error(
          "Unable to load shared website header."
        );

      }


      const headerHTML =
        await response.text();


      headerContainer.innerHTML =
        headerHTML;


      /* INITIALIZE HEADER FUNCTIONS */

      setActiveNavigation();

      initializeMobileMenu();


    } catch (error) {

      console.error(
        "Shared header loading error:",
        error
      );


      headerContainer.innerHTML = `
        <div class="shared-header-error"
             role="alert">

          Website navigation is temporarily unavailable.

          <a href="./">Return to Home</a>

        </div>
      `;

    }

  }


  /* =========================================
     NORMALIZE WEBSITE PATHS

     ALLOWS BOTH "/" AND "/INDEX.HTML"
     TO BE RECOGNIZED AS THE HOME PAGE
  ========================================= */

  function normalizePath(path) {

    return path

      .replace(/\/index\.html$/i, "/")

      .replace(/\/+$/, "");

  }


  /* =========================================
     AUTOMATIC ACTIVE PAGE HIGHLIGHT
  ========================================= */

  function setActiveNavigation() {

    const currentPath =
      normalizePath(window.location.pathname);


    const navigationLinks =
      document.querySelectorAll(
        ".shared-main-nav .shared-nav-link"
      );


    navigationLinks.forEach(function (link) {

      const linkPath =
        normalizePath(
          new URL(link.href).pathname
        );


      const isCurrentPage =
        linkPath === currentPath;


      link.classList.toggle(
        "active",
        isCurrentPage
      );


      if (isCurrentPage) {

        link.setAttribute(
          "aria-current",
          "page"
        );

      } else {

        link.removeAttribute(
          "aria-current"
        );

      }

    });


    /* =========================================
       CONTACT PAGE ACTIVE STATUS
    ========================================= */

    const contactButton =
      document.querySelector(
        ".shared-contact-button"
      );


    if (contactButton) {

      const contactPath =
        normalizePath(
          new URL(contactButton.href).pathname
        );


      const isContactPage =
        contactPath === currentPath;


      contactButton.classList.toggle(
        "active",
        isContactPage
      );


      if (isContactPage) {

        contactButton.setAttribute(
          "aria-current",
          "page"
        );

      } else {

        contactButton.removeAttribute(
          "aria-current"
        );

      }

    }

  }


  /* =========================================
     MOBILE HAMBURGER NAVIGATION
  ========================================= */

  function initializeMobileMenu() {

    const menuToggle =
      document.querySelector(
        ".shared-menu-toggle"
      );


    const mainNav =
      document.getElementById(
        "shared-main-navigation"
      );


    if (!menuToggle || !mainNav) {

      return;

    }


    /* =========================================
       CLOSE MOBILE MENU
    ========================================= */

    function closeMenu() {

      mainNav.classList.remove("open");


      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );


      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    }


    /* =========================================
       OPEN OR CLOSE MOBILE MENU
    ========================================= */

    menuToggle.addEventListener(
      "click",
      function () {

        const isOpen =
          mainNav.classList.toggle("open");


        menuToggle.setAttribute(
          "aria-expanded",
          String(isOpen)
        );


        menuToggle.setAttribute(

          "aria-label",

          isOpen
            ? "Close navigation menu"
            : "Open navigation menu"

        );

      }
    );


    /* =========================================
       CLOSE MENU AFTER SELECTING A LINK
    ========================================= */

    mainNav.querySelectorAll("a").forEach(
      function (link) {

        link.addEventListener(
          "click",
          closeMenu
        );

      }
    );


    /* =========================================
       CLOSE MENU WHEN CONTACT US
       BUTTON IS SELECTED
    ========================================= */

    const contactButton =
      document.querySelector(
        ".shared-contact-button"
      );


    if (contactButton) {

      contactButton.addEventListener(
        "click",
        closeMenu
      );

    }


    /* =========================================
       CLOSE MOBILE MENU WITH ESCAPE KEY
    ========================================= */

    document.addEventListener(
      "keydown",
      function (event) {

        if (

          event.key === "Escape" &&

          mainNav.classList.contains("open")

        ) {

          closeMenu();

          menuToggle.focus();

        }

      }
    );


    /* =========================================
       CLOSE MOBILE MENU WHEN SWITCHING
       BACK TO DESKTOP OR TABLET VIEW
    ========================================= */

    window.addEventListener(

      "resize",

      function () {

        if (window.innerWidth > 700) {

          closeMenu();

        }

      }

    );

  }


  /* =========================================
     INITIALIZE SHARED HEADER
  ========================================= */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      loadSharedHeader,
      { once: true }
    );

  } else {

    loadSharedHeader();

  }

})();
