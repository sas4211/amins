document.addEventListener("DOMContentLoaded", () => {
  // Determine root relative pathway depth dynamically
  let rootPath = "./";
  const path = window.location.pathname;
  
  if (
    path.includes("/website-engineering/") ||
    path.includes("/advanced-seo/") ||
    path.includes("/ai-workflows/") ||
    path.includes("/research-lab/")
  ) {
    rootPath = "../";
  }
  
  // Load premium navigation header
  const headerEl = document.getElementById("global-header");
  if (headerEl) {
    fetch(rootPath + "components/navigation.html")
      .then(res => {
        if (!res.ok) throw new Error("Navigation failed to load");
        return res.text();
      })
      .then(html => {
        headerEl.innerHTML = html;
        adjustLinks(headerEl, rootPath);
        highlightActiveLink();
      })
      .catch(err => console.error("Loader Error (Nav):", err));
  }

  // Load compliance footer
  const footerEl = document.getElementById("global-footer");
  if (footerEl) {
    fetch(rootPath + "components/footer.html")
      .then(res => {
        if (!res.ok) throw new Error("Footer failed to load");
        return res.text();
      })
      .then(html => {
        footerEl.innerHTML = html;
        adjustLinks(footerEl, rootPath);
        // Set dynamic date
        const yearEl = footerEl.querySelector(".current-year");
        if (yearEl) yearEl.textContent = new Date().getFullYear();
      })
      .catch(err => console.error("Loader Error (Footer):", err));
  }

  // Load omnipresent chatbot widget
  const chatbotPlaceholder = document.getElementById("chatbot-placeholder");
  if (chatbotPlaceholder) {
    fetch(rootPath + "components/global-chatbot.html")
      .then(res => {
        if (!res.ok) throw new Error("Chatbot failed to load");
        return res.text();
      })
      .then(html => {
        chatbotPlaceholder.innerHTML = html;
        initializeChatbot();
      })
      .catch(err => console.error("Loader Error (Chatbot):", err));
  }

  // Bind scroll dynamic layout trigger
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".global-nav");
    if (nav) {
      if (window.scrollY > 30) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }
  });
});

// Adjust relative file pathways for subfolders
function adjustLinks(container, rootPath) {
  if (rootPath === "../") {
    // Select normal links
    const links = container.querySelectorAll("a");
    links.forEach(link => {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("http") && !href.startsWith("#") && !href.startsWith("mailto:") && !href.startsWith("tel:")) {
        // Prefix with rootPath if pointing to known folder channels
        if (
          href.startsWith("index.html") ||
          href.startsWith("website-engineering/") ||
          href.startsWith("advanced-seo/") ||
          href.startsWith("ai-workflows/") ||
          href.startsWith("research-lab/") ||
          href.startsWith("docs/")
        ) {
          link.setAttribute("href", rootPath + href);
        }
      }
    });

    // Select images / icons
    const images = container.querySelectorAll("img, source");
    images.forEach(img => {
      const src = img.getAttribute("src");
      if (src && !src.startsWith("http")) {
        img.setAttribute("src", rootPath + src);
      }
    });
  }
}

// Highlight active menu state
function highlightActiveLink() {
  const path = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-links a");
  
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href) {
      if (
        path.endsWith(href) || 
        (href !== "index.html" && href !== "#" && path.includes(href.replace("/index.html", "")))
      ) {
        link.classList.add("active");
      }
    }
  });

  // Highlight Solutions trigger if visiting service portal subpages
  if (
    path.includes("/website-engineering/") ||
    path.includes("/advanced-seo/") ||
    path.includes("/ai-workflows/")
  ) {
    const trigger = document.querySelector(".dropdown-trigger");
    if (trigger) {
      trigger.classList.add("active");
    }
  }
}

// Local Conversational chatbot routines
function initializeChatbot() {
  const trigger = document.getElementById("chatbot-trigger-btn");
  const panel = document.getElementById("chatbot-panel-element");
  const close = document.getElementById("chatbot-close-btn");
  const send = document.getElementById("chatbot-send-btn");
  const input = document.getElementById("chatbot-input-field");
  const messages = document.getElementById("chatbot-messages-container");

  if (!trigger || !panel || !close) return;

  // Widget Lifecycle: Maintain state memory across transitions via LocalStorage
  const chatbotState = localStorage.getItem("AMINS_chatbot_state");
  if (chatbotState === "active") {
    panel.classList.add("active");
    panel.setAttribute("aria-hidden", "false");
  } else {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
  }

  // State Transitioning: Toggle panel visibility smoothly with transforms
  trigger.addEventListener("click", () => {
    const isActive = panel.classList.toggle("active");
    panel.setAttribute("aria-hidden", isActive ? "false" : "true");
    localStorage.setItem("AMINS_chatbot_state", isActive ? "active" : "minimized");
  });

  close.addEventListener("click", () => {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
    localStorage.setItem("AMINS_chatbot_state", "minimized");
  });

  // Hybrid AI-to-WhatsApp Handshake Router
  const whatsappBtn = panel.querySelector(".whatsapp-route-btn");
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      
      const targetPhone = "18005550199";
      
      // Extract current window telemetry
      const activeUrl = window.location.href;
      const searchParams = window.location.search || "None";
      const timestamp = new Date().toISOString();
      const pageTitle = document.title;
      
      // Determine service viewed based on directory path
      let serviceViewed = "Global Acquisition Gateway";
      const pathname = window.location.pathname;
      if (pathname.includes("/website-engineering/")) {
        serviceViewed = "Enterprise Web Architecture & Decoupled Frontend Engineering";
      } else if (pathname.includes("/advanced-seo/")) {
        serviceViewed = "Programmatic SEO Architecture & Semantic Web Structuring";
      } else if (pathname.includes("/ai-workflows/")) {
        serviceViewed = "Cognitive AI Automation & Autonomous Corporate Agent Workflows";
      } else if (pathname.includes("/research-lab/")) {
        serviceViewed = "Technical Research & Optimization Lab";
      } else if (pathname.includes("/commercial/")) {
        serviceViewed = "Commercial Landing Hub";
      }

      // Sanitize telemetry context inputs to prevent structural breaks
      const sanitize = (str) => str.replace(/[<>'"&;]/g, "");
      
      const sanitizedService = sanitize(serviceViewed);
      const sanitizedUrl = sanitize(activeUrl);
      const sanitizedParams = sanitize(searchParams);
      const sanitizedTitle = sanitize(pageTitle);

      // Format a clean, highly structured, URL-safe payload string
      const messagePayload = `Hello AMINS. I am requesting an enterprise consultation.

[Telemetry Context Details]:
- Service Track: ${sanitizedService}
- Current URL: ${sanitizedUrl}
- Query Parameters: ${sanitizedParams}
- Active Title: ${sanitizedTitle}
- System Handshake Time: ${timestamp}`;

      const encodedPayload = encodeURIComponent(messagePayload);
      
      // Execute window.open redirect to official Meta WhatsApp Business API endpoint
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodedPayload}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Handle messages
  const sendMessage = () => {
    const text = input.value.trim();
    if (!text) return;

    // Append User message
    appendMessage(text, "user");
    input.value = "";

    // Simulate Agent Intelligent response delay
    setTimeout(() => {
      const response = generateIntelligentResponse(text);
      appendMessage(response, "bot");
    }, 800);
  };

  send.addEventListener("click", sendMessage);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function appendMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chatbot-message ${sender}`;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function generateIntelligentResponse(query) {
    const lowercase = query.toLowerCase();
    
    if (lowercase.includes("price") || lowercase.includes("cost") || lowercase.includes("quote")) {
      return "Enterprise integrations and services are tailored to your architectural scale. Let me route you to our WhatsApp Specialist for immediate scoping details!";
    }
    if (lowercase.includes("seo") || lowercase.includes("search") || lowercase.includes("traffic")) {
      return "We design custom programmatic indexation systems targeting sub-second load triggers. Check out our Advanced SEO vertical for architecture maps, or speak to our Specialist!";
    }
    if (lowercase.includes("ai") || lowercase.includes("agent") || lowercase.includes("automation")) {
      return "Cognitive AI workflows are built using decoupled node execution systems. You can read details in /ai-workflows/, or let's discuss details over WhatsApp!";
    }
    if (lowercase.includes("book") || lowercase.includes("schedule") || lowercase.includes("consultation") || lowercase.includes("meet")) {
      return "I can initiate a calendar verification sequence for our enterprise slots. Click the WhatsApp button below to instantly lock a corporate slot with our executive handler.";
    }
    return "Thank you for contacting AMINS. Our systems specialize in High-Performance Web Architectures, Programmatic SEO, and Cognitive AI Automations. How can we scale your platforms today?";
  }
}



