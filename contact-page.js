(function () {
  var SUPABASE_URL = 'https://bfrdiqaokplzgteiqwqb.supabase.co/rest/v1/';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_oTEkEtM0kfBYOei2aobsOA_IZ6227PX';
  var supabaseClient = null;

  if (window.emailjs && typeof window.emailjs.init === 'function') {
    window.emailjs.init({ publicKey: 'csb6biX4gbTI1dU0O' });
  } else {
    console.error('EmailJS browser SDK did not load.');
  }

  if (window.supabase && typeof window.supabase.createClient === 'function') {
    // supabase-js appends /rest/v1 itself, so give it the project origin.
    supabaseClient = window.supabase.createClient(
      new URL(SUPABASE_URL).origin,
      SUPABASE_PUBLISHABLE_KEY
    );
  } else {
    console.error('Supabase JS v2 did not load.');
  }

  var navigation = document.querySelector('.contact-page-shell .hero-and-navigation');
  var toggle = document.getElementById('mobileMenuToggle');
  var links = document.getElementById('mobileNavDrawer');

  if (navigation && toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = navigation.classList.toggle('is-menu-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.addEventListener('click', function (event) {
      if (!event.target.closest('a')) return;
      navigation.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  var form = document.getElementById('contactEnquiryForm');
  var confirmation = document.getElementById('contactConfirmation');

  if (!form || !confirmation) return;

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    confirmation.hidden = true;
    confirmation.textContent = '';

    var honeypot = form.elements.namedItem('website');
    if (honeypot && honeypot.value.trim()) return;

    var firstName = form.elements.namedItem('firstName');
    var lastName = form.elements.namedItem('lastName');
    var email = form.elements.namedItem('email');
    var phone = form.elements.namedItem('phone');
    var message = form.elements.namedItem('message');
    [firstName, lastName, email, phone, message].forEach(function (field) {
      field.value = field.value.trim();
    });

    if (!form.reportValidity()) return;

    function showError() {
      confirmation.textContent = "We couldn't submit your enquiry. Please call +91 96635 55681.";
      confirmation.hidden = false;
      confirmation.focus();
    }

    if (!supabaseClient) {
      showError();
      return;
    }

    var submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      var result = await supabaseClient
        .from('enquiries')
        .insert({
          first_name: firstName.value,
          last_name: lastName.value,
          email: email.value,
          phone: phone.value,
          message: message.value
        });

      if (result.error) throw result.error;

      try {
        window.emailjs.send('service_m77xjgs', 'template_gcw61hp', {
          first_name: firstName.value,
          last_name: lastName.value,
          email: email.value,
          phone: phone.value,
          message: message.value
        }).catch(function (error) {
          console.error('EmailJS lead notification failed.', error);
        });
      } catch (error) {
        console.error('EmailJS lead notification failed.', error);
      }

      form.reset();
      confirmation.textContent = 'Thanks for your enquiry. Our team will be in touch soon.';
      confirmation.hidden = false;
      confirmation.focus();
    } catch (error) {
      console.error('Supabase enquiry insert failed.', error);
      showError();
    } finally {
      submitButton.disabled = false;
    }
  });
})();
