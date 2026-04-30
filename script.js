const dorks = [
      {
        key: "contactForm",
        title: "Contact Form Files",
        description: "Common contact form filenames and page titles.",
        tag: "contact",
        category: "Contact",
        query: 'site:{domain} (intitle:"contact.php" OR intitle:"contactus" OR intitle:"contactus.php" OR intitle:"contactus.aspx" OR intitle:"contactus.asp" OR intitle:"contact-us.html" OR intitle:"contact_us.html" OR intitle:"contact.html")'
      },
      {
        key: "contactPage",
        title: "Contact Page URLs",
        description: "Contact pages using URL patterns.",
        tag: "contact",
        category: "Contact",
        query: 'site:{domain} (inurl:"contact.php" OR inurl:"contactus" OR inurl:"contactus.php" OR inurl:"contactus.aspx" OR inurl:"contactus.asp" OR inurl:"contact-us.html" OR inurl:"contact_us.html" OR inurl:"contact.html")'
      },
      {
        key: "feedbackForm",
        title: "Feedback Forms",
        description: "Feedback and submission pages.",
        tag: "feedback",
        category: "Feedback",
        query: 'site:{domain} (inurl:"feedback.php" OR inurl:"send feedback" OR inurl:"feedbackus.php" OR inurl:"feedback.aspx" OR inurl:"feedback.asp" OR inurl:"feedback.html" OR intitle:"send feedback")'
      },
      {
        key: "submitRequest",
        title: "Submit Request Pages",
        description: "Request and message submission pages.",
        tag: "request",
        category: "Submit",
        query: 'site:{domain} (inurl:"send us a message" OR intitle:"send us a message" OR inurl:"submit a request" OR intitle:"submit a request")'
      },
      {
        key: "contactSupport",
        title: "Contact Support",
        description: "Support and support-contact pages.",
        tag: "support",
        category: "Support",
        query: 'site:{domain} (intitle:"support.php" OR intitle:"support" OR intitle:"contactus.php" OR intitle:"support.aspx" OR intitle:"support.asp" OR intitle:"support.html" OR intitle:"support-us.html")'
      },
      {
        key: "submitPages",
        title: "Submit Pages",
        description: "Generic submit pages and submission flows.",
        tag: "submit",
        category: "Submit",
        query: 'site:{domain} (inurl:"submit messages" OR inurl:"submit" OR inurl:"submit form" OR intitle:"submit form" OR intitle:"submit.php" OR intitle:"submit.aspx" OR intitle:"submit.asp")'
      },
      {
        key: "supportCenter",
        title: "Support Centers",
        description: "Support center and help hub pages.",
        tag: "support",
        category: "Support",
        query: 'site:{domain} (inurl:"support center" OR intitle:"support center" OR inurl:"help center" OR intitle:"help center")'
      },
      {
        key: "reportPages",
        title: "Report Pages",
        description: "Report, abuse report, and issue intake pages.",
        tag: "report",
        category: "Report",
        query: 'site:{domain} (inurl:"submit a report" OR intitle:"submit a report" OR intitle:"report abuse" OR inurl:"report abuse" OR intitle:"report")'
      },
      {
        key: "attachmentForms",
        title: "Attachment Forms",
        description: "Forms that mention optional attachments.",
        tag: "forms",
        category: "Forms",
        query: 'site:{domain} intext:"Attachments (optional)"'
      },
      {
        key: "requestTypeForms",
        title: "Request Type Forms",
        description: "Request form URL patterns.",
        tag: "request",
        category: "Forms",
        query: 'site:{domain} (inurl:"request-form" OR inurl:"submit-a-request" OR inurl:"request-form.aspx" OR inurl:"request.php" OR intitle:"request form")'
      },
      {
        key: "jobApplication",
        title: "Job Applications",
        description: "Careers, application, and recruiting forms.",
        tag: "careers",
        category: "Forms",
        query: 'site:{domain} (intitle:"job application" OR intitle:"careers" OR intitle:"apply now" OR inurl:"job" OR inurl:"career" OR inurl:"apply")'
      },
      {
        key: "newsletterSubscription",
        title: "Newsletter Signup",
        description: "Newsletter and subscription forms.",
        tag: "signup",
        category: "Forms",
        query: 'site:{domain} (intitle:"newsletter" OR intitle:"subscribe" OR inurl:"newsletter" OR inurl:"subscribe")'
      },
      {
        key: "supportTickets",
        title: "Support Tickets",
        description: "Support ticket creation and ticket intake pages.",
        tag: "ticket",
        category: "Support",
        query: 'site:{domain} (intitle:"support ticket" OR intitle:"create ticket" OR inurl:"ticket" OR inurl:"support")'
      },
      {
        key: "testimonialSubmission",
        title: "Testimonials",
        description: "Testimonial, review, and public feedback forms.",
        tag: "review",
        category: "Feedback",
        query: 'site:{domain} (intitle:"testimonial" OR intitle:"submit testimonial" OR inurl:"testimonial" OR inurl:"review")'
      },
      {
        key: "askQuestion",
        title: "Ask a Question",
        description: "Question and inquiry submission forms.",
        tag: "question",
        category: "Contact",
        query: 'site:{domain} (intitle:"ask a question" OR intitle:"question" OR inurl:"question" OR inurl:"ask")'
      },
      {
        key: "requestCallback",
        title: "Callback Requests",
        description: "Callback and call request forms.",
        tag: "callback",
        category: "Contact",
        query: 'site:{domain} (intitle:"request a callback" OR intitle:"callback" OR inurl:"callback" OR inurl:"call")'
      },
      {
        key: "bugReport",
        title: "Bug Reports",
        description: "Bug report and product issue forms.",
        tag: "bug",
        category: "Report",
        query: 'site:{domain} (intitle:"bug report" OR intitle:"report bug" OR inurl:"bug" OR inurl:"report")'
      },
      {
        key: "suggestionBox",
        title: "Suggestion Boxes",
        description: "Suggestion and idea submission pages.",
        tag: "ideas",
        category: "Feedback",
        query: 'site:{domain} (intitle:"suggestion" OR intitle:"feedback" OR inurl:"suggestion" OR inurl:"idea")'
      },
      {
        key: "registrationForms",
        title: "Registration Forms",
        description: "Registration and sign-up forms.",
        tag: "register",
        category: "Forms",
        query: 'site:{domain} (intitle:"register" OR intitle:"sign up" OR inurl:"register" OR inurl:"signup")'
      },
      {
        key: "quoteRequest",
        title: "Quote Requests",
        description: "Quote and estimate request forms.",
        tag: "quote",
        category: "Forms",
        query: 'site:{domain} (intitle:"quote request" OR intitle:"get a quote" OR inurl:"quote" OR inurl:"request")'
      },
      {
        key: "reviewSubmission",
        title: "Review Submission",
        description: "Review and rating submission forms.",
        tag: "review",
        category: "Feedback",
        query: 'site:{domain} (intitle:"write a review" OR intitle:"review" OR inurl:"review" OR inurl:"rating")'
      }
    ];

    const categoryColors = {
      Contact: "var(--primary)",
      Feedback: "var(--green)",
      Submit: "var(--amber)",
      Support: "var(--violet)",
      Report: "var(--rose)",
      Forms: "var(--primary-strong)"
    };

    const domainInput = document.getElementById("domainInput");
    const filterInput = document.getElementById("filterInput");
    const dorksGrid = document.getElementById("dorksGrid");
    const tabs = document.getElementById("tabs");
    const notification = document.getElementById("notification");
    const themeToggle = document.getElementById("themeToggle");
    const copyLastQuery = document.getElementById("copyLastQuery");
    const openFirst = document.getElementById("openFirst");
    const queryPreview = document.getElementById("queryPreview");
    const visibleCount = document.getElementById("visibleCount");
    const summaryText = document.getElementById("summaryText");
    const emptyState = document.getElementById("emptyState");
    let activeCategory = "All";
    let selectedDork = dorks[0];
    let lastQuery = "";

    function cleanDomain(value) {
      return value
        .trim()
        .replace(/^https?:\/\//i, "")
        .replace(/^www\./i, "")
        .split("/")[0]
        .replace(/[^a-z0-9.-]/gi, "");
    }

    function composeQuery(template) {
      const domain = cleanDomain(domainInput.value) || "{domain}";
      return template.query.replaceAll("{domain}", domain);
    }

    function updatePreview(template = selectedDork) {
      selectedDork = template;
      lastQuery = composeQuery(template);
      queryPreview.textContent = lastQuery;
    }

    function showNotification(message, type = "success") {
      notification.textContent = message;
      notification.classList.toggle("error", type === "error");
      notification.classList.add("show");
      window.clearTimeout(showNotification.timer);
      showNotification.timer = window.setTimeout(() => {
        notification.classList.remove("show");
      }, 2600);
    }

    function runDork(template) {
      const domain = cleanDomain(domainInput.value);

      if (!domain) {
        showNotification("Enter a domain first.", "error");
        domainInput.focus();
        updatePreview(template);
        return;
      }

      updatePreview(template);
      window.open(`https://www.google.com/search?q=${encodeURIComponent(lastQuery)}`, "_blank", "noopener,noreferrer");
      showNotification("Search opened in a new tab.");
    }

    function filteredDorks() {
      const term = filterInput.value.trim().toLowerCase();
      return dorks.filter((dork) => {
        const inCategory = activeCategory === "All" || dork.category === activeCategory;
        const haystack = `${dork.title} ${dork.description} ${dork.tag} ${dork.category}`.toLowerCase();
        return inCategory && (!term || haystack.includes(term));
      });
    }

    function renderTabs() {
      const categories = ["All", ...Array.from(new Set(dorks.map((dork) => dork.category)))];
      tabs.innerHTML = categories.map((category) => `
        <button class="tab-button ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `).join("");

      tabs.querySelectorAll(".tab-button").forEach((button) => {
        button.addEventListener("click", () => {
          activeCategory = button.dataset.category;
          renderTabs();
          renderDorks();
        });
      });
    }

    function renderDorks() {
      const visible = filteredDorks();
      visibleCount.textContent = `${visible.length} template${visible.length === 1 ? "" : "s"}`;
      summaryText.textContent = activeCategory === "All"
        ? `Showing ${visible.length} of ${dorks.length} templates.`
        : `Showing ${visible.length} ${activeCategory.toLowerCase()} templates.`;
      emptyState.style.display = visible.length ? "none" : "block";

      dorksGrid.innerHTML = visible.map((dork) => `
        <button class="dork-card" type="button" data-key="${dork.key}" style="--accent: ${categoryColors[dork.category]};">
          <div class="card-top">
            <h3>${dork.title}</h3>
            <span class="tag">${dork.tag}</span>
          </div>
          <p>${dork.description}</p>
          <span class="run-indicator">Open Google search</span>
        </button>
      `).join("");

      dorksGrid.querySelectorAll(".dork-card").forEach((card) => {
        const dork = dorks.find((item) => item.key === card.dataset.key);
        card.addEventListener("mouseenter", () => updatePreview(dork));
        card.addEventListener("focus", () => updatePreview(dork));
        card.addEventListener("click", () => runDork(dork));
      });

      if (!visible.includes(selectedDork) && visible[0]) {
        updatePreview(visible[0]);
      } else {
        updatePreview(selectedDork);
      }
    }

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      themeToggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      localStorage.setItem("theme", theme);
    }

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    filterInput.addEventListener("input", renderDorks);
    domainInput.addEventListener("input", () => updatePreview(selectedDork));

    openFirst.addEventListener("click", () => {
      const visible = filteredDorks();
      runDork(visible[0] || dorks[0]);
    });

    copyLastQuery.addEventListener("click", async () => {
      updatePreview(selectedDork);
      if (!cleanDomain(domainInput.value)) {
        showNotification("Enter a domain before copying.", "error");
        domainInput.focus();
        return;
      }

      try {
        await navigator.clipboard.writeText(lastQuery);
        showNotification("Query copied.");
      } catch {
        showNotification("Clipboard access was blocked.", "error");
      }
    });

    applyTheme(localStorage.getItem("theme") || "light");
    renderTabs();
    renderDorks();
