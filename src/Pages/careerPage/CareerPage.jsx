import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaCloud,
  FaCode,
  FaEnvelope,
  FaFileUpload,
  FaInstagram,
  FaLinkedin,
  FaShieldAlt,
  FaTimes,
} from "react-icons/fa";
import { Footer } from "../../components/Footer/footer";
import Navbar from "../../components/Header/header";
import "./career.css";

const ROLES = [
  {
    id: "fullstack",
    title: "Fullstack Developers",
    subtitle: "(Frontend + Backend)",
    icon: FaCode,
    description:
      "Build scalable web applications from UI to database using modern frameworks, REST APIs, and cloud-ready practices.",
  },
  {
    id: "devops",
    title: "DevOps",
    subtitle: "Cloud & Automation",
    icon: FaCloud,
    description:
      "Master CI/CD pipelines, containerization, cloud deployments, monitoring, and infrastructure automation.",
  },
  {
    id: "testing",
    title: "Software Testing",
    subtitle: "Manual & Automation QA",
    icon: FaShieldAlt,
    description:
      "Ensure rock-solid software quality through structured test planning, API validation, and automated testing suites.",
  },
];

const HERO_SLIDES = [
  {
    src: "/Images/careers/career-launch-1.jpg",
    alt: "AspireQ Career Launch Program - Kickstart Your Dream Career",
    tagline: "Kickstart Your Dream Career • Your Career. Our Priority.",
  },
  {
    src: "/Images/careers/career-launch-2.jpg",
    alt: "AspireQ Career Launch Program - Step into a Brighter Future",
    tagline: "Step into a Brighter Future • Dream Big! Build Your Career with AspireQ",
  },
];

const PROGRAM_GALLERY = [
  {
    src: "/Images/careers/program-training.jpg",
    alt: "Mentor guiding freshers during hands-on coding training at AspireQ",
    title: "Mentor-Led Practical Training",
    caption: "Learn directly from experienced engineers on real-world tech stacks.",
  },
  {
    src: "/Images/careers/program-teamwork.jpg",
    alt: "Engineers collaborating on code reviews and cloud architecture",
    title: "Real Project Collaboration",
    caption: "Work in agile teams with code reviews, DevOps workflows, and QA.",
  },
  {
    src: "/Images/careers/program-growth.jpg",
    alt: "Confident young software developer working at AspireQ office",
    title: "Career-Ready Confidence",
    caption: "Build the skills and portfolio needed to launch your tech career.",
  },
];

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CAREER_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbxsvomfFcKtJXIEoiaDpccWmE3z0N35uYmtq7UhSWYBJuBFJWWdGg_ORyL5FD3arUac/exec";

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  role: "",
  qualification: "",
  message: "",
};

const CareerPage = () => {
  const formSectionRef = useRef(null);
  const rolesSectionRef = useRef(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalState, setModalState] = useState({
    open: false,
    success: false,
    message: "",
  });

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectRole = (roleLabel) => {
    setFormData((prev) => ({ ...prev, role: roleLabel }));
    scrollToSection(formSectionRef);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, mobile: digitsOnly }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setModalState({
        open: true,
        success: false,
        message: "Resume file must be smaller than 5 MB.",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setResumeFile(file);
  };

  const readFileAsBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        const base64 = result.includes(",") ? result.split(",")[1] : result;
        resolve(base64);
      };
      reader.onerror = () => reject(new Error("Failed to read resume file"));
      reader.readAsDataURL(file);
    });

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const isFormValid = () => {
    return (
      formData.firstName.trim() !== "" &&
      formData.lastName.trim() !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
      /^\d{10}$/.test(formData.mobile.trim()) &&
      formData.role.trim() !== ""
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      let resumeBase64 = "";
      if (resumeFile) {
        resumeBase64 = await readFileAsBase64(resumeFile);
      }

      const formattedMessage = [
        `[Career Application - Career Launch Program]`,
        `Preferred Role: ${formData.role}`,
        formData.qualification.trim()
          ? `Qualification: ${formData.qualification.trim()}`
          : null,
        resumeFile
          ? `Resume: ${resumeFile.name} (${Math.max(
              1,
              Math.round(resumeFile.size / 1024)
            )} KB)`
          : null,
        formData.message.trim()
          ? `Message: ${formData.message.trim()}`
          : null,
      ]
        .filter(Boolean)
        .join("\n");

      const dataToSend = {
        FirstName: formData.firstName.trim(),
        LastName: formData.lastName.trim(),
        EmailID: formData.email.trim(),
        MobileNumber: formData.mobile.trim(),
        PreferredRole: formData.role,
        Qualification: formData.qualification.trim(),
        ResumeName: resumeFile ? resumeFile.name : "",
        ResumeMimeType: resumeFile ? resumeFile.type : "",
        ResumeBase64: resumeBase64,
        Message: formattedMessage,
      };

      const response = await fetch(CONTACT_ENDPOINT, {
        redirect: "follow",
        method: "POST",
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        setModalState({
          open: true,
          success: true,
          message:
            "Thank you for applying to AspireQ's Career Launch Program! Our HR team will connect with you shortly.",
        });
        setFormData(INITIAL_FORM);
        handleRemoveFile();
      } else {
        setModalState({
          open: true,
          success: false,
          message:
            "There was an issue submitting your application. Please try again or reach out to hr@aspireq.in.",
        });
      }
    } catch (error) {
      setModalState({
        open: true,
        success: false,
        message: `Unable to submit right now (${error.message}). Please try again or contact us at hr@aspireq.in.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="career-page">
        {/* Decorative background accents */}
        <div className="career-bg-shape career-bg-shape-top" aria-hidden="true" />
        <div
          className="career-bg-shape career-bg-shape-bottom"
          aria-hidden="true"
        />

        {/* Hero Section */}
        <section className="career-hero">
          <div className="career-container career-hero-grid">
            <div className="career-hero-content">
              <div className="career-brand-pill">
                <img
                  src="/Images/logo.png"
                  alt="AspireQ"
                  className="career-brand-logo"
                />
              </div>

              <h1 className="career-hero-title">
                <span className="text-teal">Career Launch</span> Program
              </h1>

              <p className="career-tagline">Learn. Grow. Get Hired.</p>

              <p className="career-subtitle">
                Kickstart your career with{" "}
                <strong>AspireQ&apos;s Career Launch Program!</strong> Gain hands-on
                engineering experience, real project exposure, and a clear path
                into tech.
              </p>

              <div className="career-urgency-row">
                <div className="career-deadline-pill">
                  <FaCalendarAlt aria-hidden="true" />
                  <span>
                    Last Date to Apply: <strong>15 Dec</strong>
                  </span>
                </div>

                <div className="career-seats-tag">
                  <span className="seats-tag-dot" aria-hidden="true" />
                  <span>
                    Limited Batch: <strong>25 Seats Only</strong>
                  </span>
                </div>
              </div>

              <div className="career-hero-actions">
                <button
                  type="button"
                  className="career-btn-primary"
                  onClick={() => scrollToSection(formSectionRef)}
                >
                  Apply Now <FaArrowRight aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="career-btn-outline"
                  onClick={() => scrollToSection(rolesSectionRef)}
                >
                  Explore Roles
                </button>
              </div>

              <div className="career-quick-contact">
                <a href="mailto:hr@aspireq.in" className="quick-contact-item">
                  <FaEnvelope aria-hidden="true" />
                  <span>hr@aspireq.in</span>
                </a>
                <span className="quick-divider" aria-hidden="true">
                  |
                </span>
                <a
                  href="https://www.instagram.com/aspireqofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-contact-item"
                >
                  <FaInstagram aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <span className="quick-divider" aria-hidden="true">
                  |
                </span>
                <a
                  href="https://www.linkedin.com/company/aspireq/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-contact-item"
                >
                  <FaLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Program Poster Slider (same as About Us) */}
            <div className="career-hero-slider-wrap">
              <div className="career-slider-intro">
                <span className="career-slider-eyebrow">
                  Your Career. Our Priority.
                </span>
                <h2 className="career-slider-heading">
                  Step Into a Brighter Future
                </h2>
                <p className="career-slider-text">
                  Train on live industry projects for 3 months, sharpen your
                  technical skills with mentors, and launch your full-time tech
                  career with AspireQ.
                </p>
              </div>
              <Swiper
                modules={[Autoplay, EffectCoverflow]}
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={1}
                coverflowEffect={{
                  rotate: 50,
                  stretch: 0,
                  depth: 100,
                  modifier: 1,
                  slideShadows: true,
                }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
              >
                {HERO_SLIDES.map((slide) => (
                  <SwiperSlide key={slide.src}>
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="career-slide-image"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        {/* Available Roles Section */}
        <section className="career-roles-section" ref={rolesSectionRef}>
          <div className="career-container">
            <div className="section-heading-wrap">
              <span className="section-pill">Available Roles</span>
              <h2>Choose Your Career Track</h2>
              <p>
                Select a track that matches your passion and apply directly
                below.
              </p>
            </div>

            <div className="roles-grid">
              {ROLES.map((role) => {
                const IconComponent = role.icon;
                const fullRoleName =
                  role.id === "fullstack"
                    ? `${role.title} ${role.subtitle}`
                    : role.title;
                return (
                  <article className="role-card" key={role.id}>
                    <div className="role-icon-wrap">
                      <IconComponent aria-hidden="true" />
                    </div>
                    <h3>{role.title}</h3>
                    <span className="role-subtitle">{role.subtitle}</span>
                    <p>{role.description}</p>
                    <button
                      type="button"
                      className="role-apply-link"
                      onClick={() => handleSelectRole(fullRoleName)}
                    >
                      Apply for {role.title}{" "}
                      <FaArrowRight aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Package & Training Fee Highlights */}
            <div className="highlights-grid">
              <div className="highlight-box">
                <div className="highlight-value">₹2.4 LPA</div>
                <div className="highlight-label">Package</div>
              </div>

              <div className="highlight-box">
                <div className="highlight-value">₹20,000 Only</div>
                <div className="highlight-label">
                  Training Fee (for 3 Months)
                </div>
              </div>
            </div>
            <p className="tc-note">* T &amp; C Applied</p>
          </div>
        </section>

        {/* Program Gallery Section */}
        <section className="career-gallery-section">
          <div className="career-container">
            <div className="section-heading-wrap">
              <span className="section-pill">Program Glimpse</span>
              <h2>Learn, Collaborate &amp; Grow at AspireQ</h2>
              <p>
                A peek into the hands-on training environment, mentorship, and
                team culture waiting for you.
              </p>
            </div>

            <div className="gallery-grid">
              {PROGRAM_GALLERY.map((photo) => (
                <figure className="gallery-card" key={photo.src}>
                  <div className="gallery-image-wrap">
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </div>
                  <figcaption className="gallery-caption">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Application Form Section */}
        <section className="career-form-section" ref={formSectionRef}>
          <div className="career-container career-form-wrapper">
            <div className="career-form-info">
              <span className="section-pill">Apply Now</span>
              <h2>Start Your Journey With AspireQ</h2>
              <p>
                Fill out the application form and our HR team will get in touch
                with you for the upcoming fresher batch.
              </p>

              <div className="hr-contact-card">
                <h3>Connect With AspireQ</h3>
                <a href="mailto:hr@aspireq.in" className="hr-contact-link">
                  <span className="hr-icon">
                    <FaEnvelope aria-hidden="true" />
                  </span>
                  <div>
                    <small>Email HR</small>
                    <strong>hr@aspireq.in</strong>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/aspireqofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hr-contact-link"
                >
                  <span className="hr-icon">
                    <FaInstagram aria-hidden="true" />
                  </span>
                  <div>
                    <small>Instagram</small>
                    <strong>@aspireqofficial</strong>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/company/aspireq/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hr-contact-link"
                >
                  <span className="hr-icon">
                    <FaLinkedin aria-hidden="true" />
                  </span>
                  <div>
                    <small>LinkedIn</small>
                    <strong>AspireQ</strong>
                  </div>
                </a>
                <p className="hr-tc">T &amp; C Applied</p>
              </div>
            </div>

            <form
              className="career-contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-header-row">
                <h3>Program Application Form</h3>
                <span className="form-deadline-badge">
                  <FaCalendarAlt aria-hidden="true" /> Last Date: 15 Dec
                </span>
              </div>

              <div className="career-form-row">
                <div className="career-form-group">
                  <label htmlFor="career-firstName">
                    First Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="career-firstName"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    required
                  />
                </div>

                <div className="career-form-group">
                  <label htmlFor="career-lastName">
                    Last Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="career-lastName"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    required
                  />
                </div>
              </div>

              <div className="career-form-row">
                <div className="career-form-group">
                  <label htmlFor="career-email">
                    Email ID <span className="required-star">*</span>
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="career-form-group">
                  <label htmlFor="career-mobile">
                    Mobile Number <span className="required-star">*</span>
                  </label>
                  <input
                    id="career-mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    maxLength={10}
                    required
                  />
                </div>
              </div>

              <div className="career-form-row">
                <div className="career-form-group">
                  <label htmlFor="career-role">
                    Preferred Role <span className="required-star">*</span>
                  </label>
                  <select
                    id="career-role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Preferred Role --</option>
                    <option value="Fullstack Developers (Frontend + Backend)">
                      Fullstack Developers (Frontend + Backend)
                    </option>
                    <option value="DevOps">DevOps</option>
                    <option value="Software Testing">Software Testing</option>
                    <option value="Not Sure / Need Guidance">
                      Not Sure / Need Guidance
                    </option>
                  </select>
                </div>

                <div className="career-form-group">
                  <label htmlFor="career-qualification">
                    Qualification / Passing Year
                  </label>
                  <input
                    id="career-qualification"
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    placeholder="e.g. B.E. CS / MCA (2025)"
                  />
                </div>
              </div>

              <div className="career-form-group">
                <label htmlFor="career-resume">Upload Resume (PDF / DOC)</label>
                <div className="career-file-upload">
                  <input
                    ref={fileInputRef}
                    id="career-resume"
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="career-file-input"
                  />
                  <label htmlFor="career-resume" className="career-file-label">
                    <FaFileUpload aria-hidden="true" />
                    <span>
                      {resumeFile
                        ? resumeFile.name
                        : "Choose resume file (.pdf, .doc, .docx)"}
                    </span>
                  </label>
                  {resumeFile && (
                    <button
                      type="button"
                      className="career-file-remove"
                      onClick={handleRemoveFile}
                      aria-label="Remove selected resume"
                    >
                      <FaTimes aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="career-form-group">
                <label htmlFor="career-message">
                  Message / Skills Summary
                </label>
                <textarea
                  id="career-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your skills, projects, or why you want to join AspireQ (optional)..."
                />
              </div>

              <button
                type="submit"
                className="career-submit-btn"
                disabled={!isFormValid() || isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
                {!isSubmitting && <FaArrowRight aria-hidden="true" />}
              </button>
            </form>
          </div>
        </section>
      </main>

      {modalState.open && (
        <div
          className="career-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
        >
          <div className="career-modal-content">
            <button
              type="button"
              className="career-modal-close"
              onClick={() =>
                setModalState((prev) => ({ ...prev, open: false }))
              }
              aria-label="Close dialog"
            >
              ✕
            </button>
            <div id="career-modal-title" className="career-modal-header">
              AspireQ Careers
            </div>
            <div className="career-modal-message">
              {modalState.success && (
                <FaCheckCircle
                  className="career-modal-success-icon"
                  aria-hidden="true"
                />
              )}
              <span>{modalState.message}</span>
            </div>
            <button
              type="button"
              className="career-modal-button"
              onClick={() =>
                setModalState((prev) => ({ ...prev, open: false }))
              }
            >
              OK
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CareerPage;
