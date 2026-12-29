import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import "./certificates.css";

/* ---------------------------------------------------------
   YOUR CERTIFICATES  —  add / edit / delete items here only
   ---------------------------------------------------------
   title     : name of the certificate
   issuer    : who gave it
   year      : "2025"
   category  : any group name you like. Tabs are created
               automatically from the categories you use.
   image     : file inside  public/image/certificates/
               (png / jpg / webp). Example: "/image/certificates/icpc.png"
   link      : (optional) verify / credential URL
   text      : (optional) one short line shown in the big view

   Template to copy:
   {
     title: "Certificate name",
     issuer: "Organization",
     year: "2025",
     category: "Programming",
     image: "/image/certificates/file-name.png",
     link: "",
     text: "",
   },
--------------------------------------------------------- */

const CERTIFICATES = [
  {
    title: "CCNA Network Fundamentals",
    issuer: "Ostad Academy",
    year: "2026",
    category: "Course",
    image: "/image/certificates/ccna.jpg",
    link: "",
    text: "CCNA-next generation networking engineering",
  },
  {
    title: "Introduction of computer networking",
    issuer: "simplilearn Skillup",
    year: "2026",
    category: "Course",
    image: "/image/certificates/skillup.jpeg",
    link: "",
    text: "Basic networking concepts, protocols, and technologies.",
  },
  {
    title: "Take-off programming contest",
    issuer: "Daffodil International University",
    year: "2023",
    category: "Competition",
    image: "/image/certificates/takeoff.jpeg",
    link: "",
    text: "Programming contest organized by Daffodil International University and secure the final round",
  },
  {
     title: "PHP Laravel Web Development",
     issuer: "Ostad Academy",
     year: "2026",
     category: "Course",
     image: "/image/certificates/php.jpg",
     link: "",
     text: "Learn PHP and Laravel web development fundamentals and create dynamic web applications.",
   },
  {
    title: "Research Fundamentals Bootcamp",
    issuer: "Health Informatics research lab, DIU",
    year: "2025",
    category: "Course",
    image: "/image/certificates/Research.jpeg",
    link: "",
    text: "Turning ideas into research: A hands-on workshop on research fundamentals and scientific writing.",
  },
  {
     title: "Cybersecurity Essentials",
     issuer: "Cisco Networking Academy",
     year: "2025",
     category: "Course",
     image: "/image/certificates/Cisco.jpeg",
     link: "",
     text: "Demosnstrated knowledge of cybersecurity principles, including network security, cryptography, and risk management.",
   },
   {
     title: "UI/UX Design Mastercamp",
     issuer: "Ostad Academy",
     year: "2026",
     category: "Course",
     image: "/image/certificates/ui.jpg",
     link: "",
     text: "Master the fundamentals of user interface and user experience design.",
   },
   {
     title: "SQA kickstart; Software Testing",
     issuer: "Ostad Academy",
     year: "2026",
     category: "Course",
     image: "/image/certificates/sqa.jpg",
     link: "",
     text: "Learn the fundamentals of software quality assurance and testing.",
   },
   {
     title: "Ants stem outreach program",
     issuer: "Ants Arial System",
     year: "2021",
     category: "Course",
     image: "/image/certificates/ants.png",
     link: "",
     text: "Learned the fundamentals of STEM (Science, Technology, Engineering, and Mathematics) through hands-on activities and experiments.",
   },
   {
     title: "Literature carnival",
     issuer: "Youth Colaboration Camp",
     year: "2022",
     category: "Course",
     image: "/image/certificates/youth.png",
     link: "",
     text: "Participated in the Literature Carnival organized by Youth Collaboration Camp.",
   },
   {
     title: "DCSC National Science Fest",
     issuer: "Dhaka College Science Club",
     year: "2022",
     category: "Competition",
     image: "/image/certificates/DC.jpeg",
     link: "",
     text: "Served as a volunteer in the National Science Fest organized by Dhaka College Science Club.",
   },
   {
     title: "Campus Ambassador Program",
     issuer: "Nutrition Organization for Health Awareness",
     year: "2020",
     category: "Competition",
     image: "/image/certificates/leaf.png",
     link: "",
     text: "Served as a campus ambassador for the Nutrition Organization for Health Awareness.",
   },
   {
     title: "Science Project Competition",
     issuer: "EUSCIAN Science and Technology Fair",
     year: "2019",
     category: "Competition",
     image: "/image/certificates/eusc 19.jpeg",
     link: "",
     text: "Participated in the Science Project Competition organized by EUSCIAN Science and Technology Fair and secured 2nd place in the competition.",
   },
   {
     title: "National High School Programming Contest",
     issuer: "ICT Division, Bangladesh",
     year: "2017",
     category: "Competition",
     image: "/image/certificates/ict.jpeg",
     link: "",
     text: "National level programming contest organized by ICT Division, Bangladesh. Secured 2nd place in the contest.",
   },
   {
     title: "AI Fundamentals",
     issuer: "IBM SkillsBuild",
     year: "2026",
     category: "Course",
     image: "/image/certificates/IBM.jpeg",
     link: "",
     text: "Learn the fundamentals of artificial intelligence and machine learning.",
   },
   {
     title: "AI Automation for Business",
     issuer: "Ostad Academy",
     year: "2026",
     category: "Course",
     image: "/image/certificates/automation.jpg",
     link: "",
     text: "Learn how to automate business processes using artificial intelligence and machine learning.",
   },
   {
     title: "SAGC Science Festival 20-21",
     issuer: "SAGC Science Club",
     year: "2021",
     category: "Competition",
     image: "/image/certificates/sagc.jpg",
     link: "",
     text: "Participated in the SAGC Science Festival 20-21 organized by SAGC Science Club.",
   },
   {
     title: "Inertia 1.0: Science Project Competition",
     issuer: "BiggyanPark",
     year: "2020",
     category: "Competition",
     image: "/image/certificates/biggyan.jpg",
     link: "",
     text: "Participated in the Inertia 1.0: Science Project Competition organized by BiggyanPark.",
   },
   {
     title: "Leadership Quality; Boss vs Leader",
     issuer: "goedu",
     year: "2025",
     category: "Course",
     image: "/image/certificates/sabur.jpg",
     link: "",
     text: "Develop leadership skills and understand the difference between management and leadership.",
   },
   {
     title: "Thinking of object-oriented programming",
     issuer: "goedu",
     year: "2025",
     category: "Course",
     image: "/image/certificates/akter.jpg",
     link: "",
     text: "Explore the concepts and principles of object-oriented programming.",
   },
   {
     title: "Cybersecurity Career Launchpad",
     issuer: "Ostad Academy",
     year: "2026",
     category: "Course",
     image: "/image/certificates/security.jpg",
     link: "",
     text: "Learn the fundamentals of cybersecurity and protect digital assets.",
   },
   {
     title: "Social awareness and social responsibility",
     issuer: "Kazi Anwar Hossain Social Welfare Association",
     year: "2021",
     category: "Course",
     image: "/image/certificates/kazi.png",
     link: "",
     text: "",
   },
   {
     title: "Publish a Book",
     issuer: "10 Minutes School",
     year: "2024",
     category: "Course",
     image: "/image/certificates/book.avif",
     link: "",
     text: "Learn the fundamentals of book publishing and self-publishing.",
   },
   {
     title: "Science Project Competition",
     issuer: "EUSCIAN Science and Technology Fair",
     year: "2018",
     category: "Competition",
     image: "/image/certificates/eusc 18.jpeg",
     link: "",
     text: "Science Project Competition organized by EUSCIAN Science and Technology Fair. Secured 1st place in the competition.",
   },
   {
     title: "Campus Ambassador Program",
     issuer: "NDC Fantasy Carnival",
     year: "2021",
     category: "Competition",
     image: "/image/certificates/ndc.png",
     link: "",
     text: "",
   },
   {
     title: "Effective Use of Google",
     issuer: "goedu",
     year: "2025",
     category: "Course",
     image: "/image/certificates/google.jpg",
     link: "",
     text: "Learn to use Google effectively for research and productivity.",
   },
   {
     title: "Computer Project Competition",
     issuer: "Engineering University School and College, BUET Campus",
     year: "2018",
     category: "Competition",
     image: "/image/certificates/CP.jpeg",
     link: "",
     text: "",
   },
   {
     title: "National Television Debate Competition",
     issuer: "ATN Bangla; Debate for Democracy",
     year: "2025",
     category: "Competition",
     image: "/image/certificates/award.jpg",
     link: "",
     text: "In 2025, I participated in the National Television Debate Competition organized by ATN Bangla as part of the Debate for Democracy initiative and secured runner-up in the competition. In that competition, The main guest was the honorable Presidend of Jatiyo Nagorik Party, Mr. Mahmudur Rahman Manna. The competition was held at the ATN Bangla studio, and it was a great experience to be a part of such a prestigious event.",
   },
];

/* ---------------------------------------------------------
   Certificate image (neat placeholder if the file is missing)
--------------------------------------------------------- */

function CertImage({ item }) {
  const [failed, setFailed] = useState(false);
  if (failed || !item.image) {
    return (
      <div className="cert-fallback">
        <strong>{item.title.trim().charAt(0)}</strong>
        <span>{item.issuer}</span>
      </div>
    );
  }
  return <img src={item.image} alt={`${item.title} certificate`} loading="lazy" onError={() => setFailed(true)} />;
}

/* positions of the little fanned stack on the front page */
const STACK_POSITIONS = {
  1: ["c"],
  2: ["l", "r"],
  3: ["l", "r", "c"],
};

/* ---------------------------------------------------------
   Section
--------------------------------------------------------- */

export default function Certificates() {
  const [open, setOpen] = useState(false);          // the big zoomed gallery
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null); // certificate shown large (index inside `filtered`)
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const origin = useRef({ x: 0, y: 0 });

  const categories = useMemo(() => {
    const list = [];
    CERTIFICATES.forEach((c) => {
      if (!list.includes(c.category)) list.push(c.category);
    });
    return list;
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter)),
    [filter]
  );

  const active = activeIndex !== null ? filtered[activeIndex] : null;
  const countFor = (cat) => (cat === "All" ? CERTIFICATES.length : CERTIFICATES.filter((c) => c.category === cat).length);

  const stackItems = CERTIFICATES.slice(0, 3);
  const stackPos = STACK_POSITIONS[stackItems.length] || [];

  const openGallery = (event) => {
    const r = event.currentTarget.getBoundingClientRect();
    origin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setOpen(true);
  };

  const closeGallery = () => {
    setOpen(false);
    setActiveIndex(null);
  };

  const step = (dir) =>
    setActiveIndex((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length));

  const changeFilter = (cat) => {
    setFilter(cat);
    setActiveIndex(null);
  };

  /* the gallery zooms out of the card that was clicked */
  useLayoutEffect(() => {
    if (!open || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    panelRef.current.style.transformOrigin = `${origin.current.x - rect.left}px ${origin.current.y - rect.top}px`;
  }, [open]);

  /* keyboard + scroll lock while the gallery is open */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (activeIndex !== null) setActiveIndex(null);
        else closeGallery();
      }
      if (activeIndex !== null && e.key === "ArrowRight") step(1);
      if (activeIndex !== null && e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeIndex, filtered.length]);

  return (
    <section className="section" id="certificates">
      <p className="eyebrow">07 / CERTIFICATES</p>
      <h2 className="section-title">
        Proof of
        <br />
        <span>what I learned.</span>
      </h2>
      <p className="section-lede">
        Courses, competitions and programs I have completed. Open the vault to see every certificate.
      </p>

      {/* ---- FRONT: one single card, click to open everything ---- */}
      <div
        className="cert-vault"
        role="button"
        tabIndex={0}
        onClick={openGallery}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openGallery(e);
          }
        }}
        aria-label={`Open all ${CERTIFICATES.length} certificates`}
      >
        <div className="cert-vault-text">
          <strong className="cert-vault-num">{String(CERTIFICATES.length).padStart(2, "0")}</strong>
          <h3 className="cert-vault-title">Certificates</h3>
          <div className="cert-vault-chips">
            {categories.map((cat) => (
              <span key={cat}>
                {cat} · {countFor(cat)}
              </span>
            ))}
          </div>
          <span className="btn btn-solid cert-vault-btn">View all certificates ↗</span>
        </div>

        <div className="cert-stack" aria-hidden="true">
          {stackItems.map((item, i) => (
            <div className={`cert-stack-item stack-${stackPos[i]}`} key={item.title + item.year}>
              <CertImage item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* ---- BACK: big zoomed gallery ---- */}
      {open && (
        <div className="cert-gallery" onClick={closeGallery}>
          <div
            className="cert-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="All certificates"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-panel-head">
              {active ? (
                <button type="button" className="cert-back" onClick={() => setActiveIndex(null)}>
                  ← All certificates
                </button>
              ) : (
                <div className="cert-panel-title">
                  <h3>Certificates</h3>
                  <span>
                    {filtered.length} {filtered.length === 1 ? "item" : "items"}
                  </span>
                </div>
              )}
              <button type="button" className="cert-x" onClick={closeGallery} aria-label="Close" ref={closeRef}>
                ×
              </button>
            </div>

            {!active && (
              <div className="cert-panel-tabs">
                <div className="cert-tabs" role="tablist" aria-label="Certificate categories">
                  {["All", ...categories].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={filter === cat}
                      className={`cert-tab${filter === cat ? " active" : ""}`}
                      onClick={() => changeFilter(cat)}
                    >
                      {cat}
                      <span>{countFor(cat)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="cert-panel-body">
              {!active ? (
                <div className="cert-grid" key={filter}>
                  {filtered.map((item, i) => (
                    <button
                      type="button"
                      className="cert-card"
                      key={item.title + item.year}
                      style={{ "--i": i % 9 }}
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Open certificate: ${item.title}`}
                    >
                      <div className="cert-thumb">
                        <CertImage item={item} />
                        <span className="cert-year">{item.year}</span>
                        <span className="cert-open">↗</span>
                      </div>
                      <div className="cert-info">
                        <span className="cert-cat">{item.category}</span>
                        <h4>{item.title}</h4>
                        <p>{item.issuer}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="cert-detail">
                  <div className="cert-modal-media">
                    <CertImage item={active} key={active.image + active.title} />
                  </div>

                  <div className="cert-modal-info">
                    <span className="cert-cat">{active.category}</span>
                    <h3>{active.title}</h3>
                    <p className="cert-meta">
                      {active.issuer} · {active.year}
                    </p>
                    {active.text && <p className="cert-text">{active.text}</p>}

                    {active.link && (
                      <a href={active.link} target="_blank" rel="noopener noreferrer" className="btn btn-solid cert-verify">
                        Verify credential ↗
                      </a>
                    )}

                    <div className="cert-nav">
                      <button type="button" onClick={() => step(-1)} aria-label="Previous certificate">
                        ← Prev
                      </button>
                      <span>
                        {activeIndex + 1} / {filtered.length}
                      </span>
                      <button type="button" onClick={() => step(1)} aria-label="Next certificate">
                        Next →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}