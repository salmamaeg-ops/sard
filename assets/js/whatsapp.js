// رقم الواتساب الرسمي لأكاديمية سرد لتحفيظ القرآن الكريم بالصيغة الدولية
const ACADEMY_WHATSAPP_NUMBER = "201008447186";
const ACADEMY_WHATSAPP_DISPLAY = "+20 100 844 7186";
const ACADEMY_NAME = "أكاديمية سرد لتحفيظ القرآن الكريم";

function buildWhatsAppUrl(customMessage) {
  const encodedText = encodeURIComponent(customMessage.trim());
  return `https://wa.me/${ACADEMY_WHATSAPP_NUMBER}?text=${encodedText}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const waButtons = document.querySelectorAll("[data-wa-message]");
  waButtons.forEach((btn) => {
    const defaultMsg =
      btn.getAttribute("data-wa-message") ||
      `السلام عليكم ورحمة الله وبركاته، أرغب في حجز حصة تجريبية مجانية في ${ACADEMY_NAME}.`;
    btn.setAttribute("href", buildWhatsAppUrl(defaultMsg));
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-wa-display]").forEach((el) => {
    el.textContent = ACADEMY_WHATSAPP_DISPLAY;
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.closest(".faq-item");
      if (item) {
        item.classList.toggle("open");
      }
    });
  });

  const bookingForm = document.getElementById("whatsappBookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = (document.getElementById("studentName")?.value || "").trim();
      const ageOrLevel = (document.getElementById("studentLevel")?.value || "").trim();
      const program = (document.getElementById("selectedProgram")?.value || "حصة تجريبية مجانية").trim();
      const timeSlot = (document.getElementById("preferredTime")?.value || "مرن").trim();
      const notes = (document.getElementById("extraNotes")?.value || "").trim();

      const messageLines = [
        `السلام عليكم ورحمة الله وبركاته، أتواصل مع ${ACADEMY_NAME}:`,
        `• الاسم: ${fullName || "غير محدد"}`,
        ageOrLevel ? `• العمر / المستوى: ${ageOrLevel}` : "",
        `• البرنامج المطلوب: ${program}`,
        `• الفترة الزمنية المفضلة: ${timeSlot}`,
        notes ? `• ملاحظات: ${notes}` : ""
      ].filter(Boolean);

      const waUrl = buildWhatsAppUrl(messageLines.join("\n"));
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
});
