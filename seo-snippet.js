// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.mkhealthyminds.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.mkhealthyminds.com/","title_tag":"Evidence-Based Therapy & Young Adult Therapy | MK Healthy Minds","meta_description":"Evidence-based therapy for young adults with burnout, perfectionism, procrastination and imposter phenomenon. Mental health workshops and counseling in the United States."},{"page_url":"https://www.mkhealthyminds.com/my-approach","title_tag":"Evidence-Based & Relational Therapy Approach | MK Healthy Minds","meta_description":"Multi-modal, evidence-based and relational therapy using CBT, mindfulness and feminist therapy to treat anxiety, perfectionism, burnout and procrastination for young adults."},{"page_url":"https://www.mkhealthyminds.com/treatments","title_tag":"Burnout Treatment & Perfectionism Counseling | MK Healthy Minds","meta_description":"Specialized treatment for burnout, perfectionism, procrastination and imposter phenomenon. Evidence-based therapy and CBT for anxiety and work-life balance support."},{"page_url":"https://www.mkhealthyminds.com/blog","title_tag":"Evidence-Based Therapy Insights & Mental Health Blog | MK Healthy Minds","meta_description":"Mental health blog featuring evidence-based therapy tools, CBT strategies, burnout treatment tips, procrastination help and imposter phenomenon support for young adults."}],"keywords":["Evidence-Based Therapy","Burnout Treatment","Perfectionism Counseling","Procrastination Help","Imposter Phenomenon Support","Mental Health Workshops","Young Adult Therapy","Cognitive Behavioral Therapy","Anxiety Counseling","Relational Therapy"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.mkhealthyminds.com/#localbusiness",
  "url": "https://www.mkhealthyminds.com/",
  "name": "MK Healthy Minds",
  "description": "MK Healthy Minds is the practice of licensed psychologist Maryam Khodadoust, PsyD, providing evidence-based psychotherapy and mental and behavioral health care for individuals, agencies, and communities. Specializing in burnout, perfectionism, imposter phenomenon, and procrastination, with additional training, education, supervision, and workshops.",
  "image": [
    "https://static.wixstatic.com/media/a05970_a6fb722489084871b6a94db44c327554~mv2.jpg/v1/crop/x_132,y_0,w_375,h_502/fill/w_365,h_488,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1239.jpg",
    "https://static.wixstatic.com/media/8008e3f52faf434dafbf1286d6112d13.jpg/v1/crop/x_922,y_0,w_2429,h_2848/fill/w_371,h_435,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Reading%20Corner.jpg"
  ],
  "email": "mailto:Healthymind1000@gmail.com",
  "telephone": "+1-857-523-5919",
  "areaServed": "United States",
  "founder": {
    "@type": "Person",
    "name": "Maryam Khodadoust, PsyD",
    "jobTitle": "Licensed Psychologist",
    "email": "mailto:Healthymind1000@gmail.com",
    "telephone": "+1-857-523-5919",
    "url": "https://www.mkhealthyminds.com/"
  },
  "foundingDate": "2021",
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Psychotherapy for Burnout",
        "description": "Evidence-based individual psychotherapy to address burnout caused by chronic, uncontrolled, and unaddressed stress in work, school, and life."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Psychotherapy for Perfectionism",
        "description": "Individual and group therapy using mindfulness and cognitive behavioral therapy (CBT) to address perfectionism and related anxiety, depression, and burnout."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Psychotherapy for Procrastination",
        "description": "Therapeutic support to understand and change procrastination patterns driven by anxiety, unrealistic expectations, or fear of evaluation."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Psychotherapy for Imposter Phenomenon",
        "description": "Therapy focused on addressing imposter phenomenon, impossible standards of competence, and feelings of fraudulence, especially among underrepresented or disadvantaged groups."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Workshops and Training",
        "description": "Workshops and trainings on imposter phenomenon, procrastination, perfectionism, burnout, cross-cultural communication, and resiliency for agencies, communities, and groups."
      }
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "MK Healthy Minds Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Individual Psychotherapy",
          "description": "Continuing and comprehensive mental and behavioral health care for individuals using evidence-based treatments including positive psychology, strength-based approaches, cognitive behavioral therapy, and mindfulness."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Consultation to Agencies and Communities",
          "description": "Consultation services for agencies and communities on mental and behavioral health, burnout, perfectionism, imposter phenomenon, and procrastination."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Training, Education, and Supervision",
          "description": "Training, education, and supervision in research-based psychological practice for professionals and organizations."
        }
      }
    ]
  },
  "knowsAbout": [
    "Burnout",
    "Perfectionism",
    "Procrastination",
    "Imposter phenomenon",
    "Evidence-based psychotherapy",
    "Cognitive Behavioral Therapy (CBT)",
    "Mindfulness",
    "Positive psychology",
    "Strength-based therapy",
    "Feminist therapy",
    "Cross-cultural communication",
    "Resiliency",
    "Mental and behavioral health care for young adults"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "mailto:Healthymind1000@gmail.com",
    "telephone": "+1-857-523-5919",
    "areaServed": "United States",
    "availableLanguage": "en"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
