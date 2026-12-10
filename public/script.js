/**
 * People Like Us (PLU) - Static Vanilla JavaScript
 * Handles mobile navigation toggling, contact form validation, Google Sheets submission, and WhatsApp handoff
 */

document.addEventListener('DOMContentLoaded', () => {
  // Official Contact Constants
  const OFFICIAL_WHATSAPP_NUMBER = '+2348131326315';
  const OFFICIAL_WHATSAPP_DIGITS = '2348131326315';

  // 1. Mobile Menu Toggle
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isExpanded = mobileMenu.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });
  }

  // 2. Contact Form Client-side Validation, Google Sheets API & WhatsApp Handoff
  const contactForm = document.getElementById('contactForm');
  const successBanner = document.getElementById('contactSuccess');
  const errorBanner = document.getElementById('contactError');
  const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById('fullName');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      // Helper to toggle field error
      const setError = (input, errorId, message) => {
        const errorEl = document.getElementById(errorId);
        if (errorEl) {
          if (message) {
            errorEl.textContent = message;
            errorEl.classList.add('visible');
            input.style.borderColor = '#DC2626';
            isValid = false;
          } else {
            errorEl.classList.remove('visible');
            input.style.borderColor = '';
          }
        }
      };

      // Validate Name
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal) {
        setError(nameInput, 'nameError', 'Full Name is required.');
      } else if (nameVal.length < 2) {
        setError(nameInput, 'nameError', 'Please provide a name of at least 2 characters.');
      } else {
        setError(nameInput, 'nameError', '');
      }

      // Validate Email
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        setError(emailInput, 'emailError', 'Email Address is required.');
      } else if (!emailRegex.test(emailVal)) {
        setError(emailInput, 'emailError', 'Please enter a valid email address.');
      } else {
        setError(emailInput, 'emailError', '');
      }

      // Validate Subject
      const subjectVal = subjectInput ? subjectInput.value.trim() : '';
      if (!subjectVal) {
        setError(subjectInput, 'subjectError', 'Subject is required.');
      } else if (subjectVal.length < 3) {
        setError(subjectInput, 'subjectError', 'Subject must be at least 3 characters.');
      } else {
        setError(subjectInput, 'subjectError', '');
      }

      // Validate Message
      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (!messageVal) {
        setError(messageInput, 'messageError', 'Message is required.');
      } else if (messageVal.length < 10) {
        setError(messageInput, 'messageError', 'Message must be at least 10 characters.');
      } else {
        setError(messageInput, 'messageError', '');
      }

      if (!isValid) {
        if (errorBanner) {
          errorBanner.style.display = 'block';
          errorBanner.textContent = 'Please fill out all required fields correctly before submitting.';
        }
        return;
      }

      // Hide prior error
      if (errorBanner) {
        errorBanner.style.display = 'none';
      }

      // Processing state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';
      }

      try {
        const payload = {
          fullName: nameVal,
          email: emailVal,
          subject: subjectVal,
          message: messageVal,
          source: 'PLU Static Contact Page'
        };

        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error("We couldn't process your enquiry at the moment. Please try again.");
        }

        // Confirmed success!
        contactForm.style.display = 'none';

        // Pre-fill WhatsApp message
        const whatsappText = [
          'Hello People Like Us (PLU),',
          '',
          `My name is ${nameVal}.`,
          `Email: ${emailVal}`,
          `Subject: ${subjectVal}`,
          '',
          'Message:',
          messageVal,
          '',
          '(Submitted via PLU Website Contact Form)'
        ].join('\n');

        const whatsappUrl = `https://wa.me/${OFFICIAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(whatsappText)}`;

        if (successBanner) {
          successBanner.style.display = 'block';
          successBanner.innerHTML = `
            <div style="padding: 1.5rem; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 0.75rem; text-align: left;">
              <h3 style="color: #065F46; font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">
                Thank you for contacting PLU!
              </h3>
              <p style="color: #047857; font-size: 0.85rem; margin-bottom: 1.25rem; line-height: 1.6;">
                Your enquiry has been received successfully. We appreciate your interest in People Like Us.
              </p>
              <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display: inline-flex; align-items: center; gap: 0.5rem; text-decoration: none; padding: 0.75rem 1.5rem; font-size: 0.85rem;">
                <span>Open WhatsApp to Send Message (${OFFICIAL_WHATSAPP_NUMBER})</span>
                <span>↗</span>
              </a>
              <p style="font-size: 0.75rem; color: #047857; margin-top: 0.75rem; font-style: italic;">
                Note: WhatsApp opens with your message pre-composed. You must tap Send inside WhatsApp to deliver your message.
              </p>
            </div>
          `;
        }

        // Open WhatsApp automatically
        try {
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        } catch (_) {}

      } catch (_err) {
        if (errorBanner) {
          errorBanner.style.display = 'block';
          errorBanner.textContent = "We couldn't process your enquiry at the moment. Please try again.";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  }
});
