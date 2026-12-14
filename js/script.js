// ==================================================================
//  BELLEVILLE DENTAL - script.js
//  SEQUENCE: 00 Global > 01 Common > 02 Index > 03 About >
//  04 Professional > 05 Patient > 06 Research > 07 Products >
//  08 Contact > 09 Sitemap
// ==================================================================

/* ================================================================== */
/*  00 - GLOBAL                              */
/* ================================================================== */

// AOS START
AOS.init({ duration: 800, once: true, offset: 80 });

/* ================================================================== */
/*  01 - COMMON - TOP BAR + COUNTER              */
/*  Counter + Visitor Count + Date/Time/Ticker + Geolocation           */
/* ================================================================== */

// COUNTER 0 
const counters = document.querySelectorAll('.counter');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      let el = entry.target, target = +el.dataset.target, cur = 0;
      let timer = setInterval(() => {
        cur += Math.ceil(target / 60);
        if(cur >= target){ cur = target; clearInterval(timer); }
        el.textContent = cur;
      }, 25);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// VISITOR COUNT - LocalStorage 
let visits = localStorage.getItem('belleville_visits');
visits = visits ? parseInt(visits) + 1 : 12540;
localStorage.setItem('belleville_visits', visits);
document.getElementById('visitorCount').textContent = visits.toLocaleString();

// DATE + TIME + TICKER
function updateTime(){
  let now = new Date();
  let dateStr = now.toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' });
  let timeStr = now.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
  document.getElementById('topDate').textContent = dateStr;
  document.getElementById('topTime').textContent = timeStr;
  document.getElementById('tickerText').textContent = `✦ Belleville Dental ✦ Date: ${dateStr} | Time: ${timeStr} | Location: ${document.getElementById('topLocation').textContent} | Call: 021-34567890 | WhatsApp: 923152433976 | Mon - Sat: 10 AM - 09 PM ✦ Book Your Appointment Today ✦`;
}
updateTime(); setInterval(updateTime, 1000);

// GEOLOCATION - Location
if(navigator.geolocation){
  navigator.geolocation.getCurrentPosition(pos => {
    document.getElementById('topLocation').textContent = `Lat: ${pos.coords.latitude.toFixed(2)}, Lng: ${pos.coords.longitude.toFixed(2)} - Karachi`;
  }, () => {}, { timeout: 5000 });
}

/* ================================================================== */
/*  02 - INDEX.HTML                                                    */
/*  Video Modal                         */
/* ================================================================== */

// VIDEO MODAL - Video band karne pe ruk jaye
const videoModal = document.getElementById('videoModal');
if(videoModal){
  videoModal.addEventListener('show.bs.modal', e => {
    document.getElementById('videoFrame').src = e.relatedTarget.dataset.video;
  });
  videoModal.addEventListener('hidden.bs.modal', () => {
    document.getElementById('videoFrame').src = '';
  });
}

/* ================================================================== */
/*  03 - ABOUT.HTML                                                    */
/*  Gallery Filter                                                      */
/* ================================================================== */

// GALLERY FILTER - About Page
document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    let filter = btn.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      if(filter === 'all' || item.dataset.category === filter){
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* ================================================================== */
/*  04 - PROFESSIONAL.HTML                                              */
/* ================================================================== */

/* ================================================================== */
/*  05 - PATIENT.HTML                                                  */
/*  Patient Filter                                                     */
/* ================================================================== */

// PATIENT FILTER
document.querySelectorAll('.patient-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.patient-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    let f = btn.dataset.filter;
    document.querySelectorAll('.patient-item').forEach(item => {
      item.style.display = (f === 'all' || item.dataset.category === f) ? 'block' : 'none';
    });
  });
});

/* ================================================================== */
/*  06 - RESEARCH.HTML                                                 */
/*  Research Filter + Research Modal + Volunteer Form                 */
/* ================================================================== */

// RESEARCH FILTER
document.querySelectorAll('.research-filter-btn').forEach(btn => {
  btn.addEventListener('click', function(){
    document.querySelectorAll('.research-filter-btn').forEach(b => { b.classList.remove('btn-primary','active'); b.classList.add('btn-outline-primary'); });
    this.classList.add('btn-primary','active'); this.classList.remove('btn-outline-primary');
    let filter = this.getAttribute('data-filter');
    document.querySelectorAll('.research-card-item').forEach(card => {
      card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? 'block' : 'none';
    });
  });
});

// RESEARCH MODAL
document.querySelectorAll('.research-read-btn').forEach(btn => {
  btn.addEventListener('click', function(){
    document.getElementById('researchModalTitle').textContent = this.getAttribute('data-title');
    document.getElementById('researchModalText').textContent = this.getAttribute('data-text');
    new bootstrap.Modal(document.getElementById('researchModal')).show();
  });
});

// RESEARCH VOLUNTEER FORM - WhatsApp
const researchForm = document.getElementById('researchForm');
if(researchForm){
  researchForm.addEventListener('submit', function(e){
    e.preventDefault();
    let inputs = this.querySelectorAll('.research-input');
    let text = "Hello Belleville Dental, I want to join Research.%0A%0A" + "Name: " + inputs[0].value + "%0A" + "Phone: " + inputs[1].value + "%0A" + "Topic: " + inputs[2].value;
    window.open("https://wa.me/923152433976?text=" + text, "_blank");
    alert('Thank you! WhatsApp is opening, just press Send.');
    this.reset();
  });
}

/* ================================================================== */
/*  07 - PRODUCTS.HTML                                                 */
/*  Products Filter + Cart System - LocalStorage + Qty + Remove       */
/* ================================================================== */

// PRODUCTS FILTER
document.querySelectorAll('.product-filter-btn').forEach(btn => {
  btn.addEventListener('click', function(){
    document.querySelectorAll('.product-filter-btn').forEach(b => { b.classList.remove('btn-primary','active'); b.classList.add('btn-outline-primary'); });
    this.classList.add('btn-primary','active'); this.classList.remove('btn-outline-primary');
    let filter = this.getAttribute('data-filter');
    document.querySelectorAll('.product-item').forEach(item => {
      item.style.display = (filter === 'all' || item.getAttribute('data-category') === filter) ? 'block' : 'none';
    });
  });
});

// ============================================================
// ================= CART SYSTEM - START =================
// LocalStorage + Qty - / + + Remove + Remove All
// ============================================================
let cart = [];
try{ cart = JSON.parse(localStorage.getItem('belleville_cart') || '[]'); if(!Array.isArray(cart)) cart = []; }catch(e){ cart = []; }

function saveCart(){
  try{ localStorage.setItem('belleville_cart', JSON.stringify(cart)); }catch(e){}
}

function updateCart(){
  let countEl = document.getElementById('cartCount');
  let box = document.getElementById('cartItems');
  let totalEl = document.getElementById('cartTotal');
  let emptyBox = document.getElementById('cartEmptyBox');
  let drawerCount = document.getElementById('cartDrawerCount');
  let topCount = document.getElementById('cartTopCount');
  if(!box && !countEl) return;
  let totalQty = cart.reduce(function(sum, item){ return sum + (item.qty || 1); }, 0);
  let total = cart.reduce(function(sum, item){ return sum + (item.price * (item.qty || 1)); }, 0);
  if(countEl) countEl.textContent = totalQty;
  if(drawerCount) drawerCount.textContent = totalQty + ' items';
  if(topCount) topCount.textContent = totalQty;
  if(totalEl) totalEl.textContent = total.toLocaleString('en-PK');
  if(!box) return;
  if(cart.length === 0){
    box.innerHTML = '';
    if(emptyBox) emptyBox.style.display = 'block';
    return;
  }
  if(emptyBox) emptyBox.style.display = 'none';
  box.innerHTML = cart.map(function(item, i){
    let qty = item.qty || 1;
    return '<div class="cart-item-box">'
      + '<img src="' + (item.img || '') + '" class="cart-item-img" alt="">'
      + '<div class="cart-item-info"><h6>' + item.name + '</h6><p class="cart-item-unit">Rs. ' + item.price.toLocaleString('en-PK') + ' each</p>'
      + '<div class="cart-qty-box">'
      + '<button class="cart-qty-btn" onclick="changeQty(' + i + ', -1)">-</button>'
      + '<span class="cart-qty-num">' + qty + '</span>'
      + '<button class="cart-qty-btn" onclick="changeQty(' + i + ', 1)">+</button>'
      + '</div></div>'
      + '<div class="cart-item-right"><b>Rs. ' + (item.price * qty).toLocaleString('en-PK') + '</b>'
      + '<button class="cart-item-remove" onclick="removeCartItem(' + i + ')" title="Remove this item"><i class="fa-solid fa-trash-can"></i> Remove</button>'
      + '</div></div>';
  }).join('');
}

function changeQty(index, change){
  if(!cart[index]) return;
  cart[index].qty = (cart[index].qty || 1) + change;
  if(cart[index].qty <= 0){ cart.splice(index, 1); }
  saveCart();
  updateCart();
}

function removeCartItem(index){
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

document.querySelectorAll('.product-add-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    let name = this.getAttribute('data-name');
    let price = parseInt(this.getAttribute('data-price'));
    let img = this.getAttribute('data-img') || '';
    let found = cart.find(function(item){ return item.name === name; });
    if(found){ found.qty = (found.qty || 1) + 1; }
    else { cart.push({ name: name, price: price, img: img, qty: 1 }); }
    saveCart();
    updateCart();
    let oldText = this.textContent;
    this.textContent = 'Added ✓';
    let btnRef = this;
    setTimeout(function(){ btnRef.textContent = oldText; }, 1000);
  });
});

const clearCartBtn = document.getElementById('clearCartBtn');
if(clearCartBtn){ clearCartBtn.addEventListener('click', function(){ cart = []; saveCart(); updateCart(); }); }

const checkoutBtn = document.getElementById('checkoutBtn');
if(checkoutBtn){
  checkoutBtn.addEventListener('click', function(){
    if(cart.length === 0){ return; }
    let total = cart.reduce(function(s, i){ return s + (i.price * (i.qty || 1)); }, 0);
    let text = "Hello Belleville Dental, I want to order:%0A%0A" + cart.map(function(i){ return i.name + " x " + (i.qty || 1) + " - Rs. " + (i.price * (i.qty || 1)); }).join("%0A") + "%0A%0ATotal: Rs. " + total;
    window.open("https://wa.me/923152433976?text=" + text, "_blank");
  });
}

const addMoreBtn = document.getElementById('addMoreBtn');
if(addMoreBtn){
  addMoreBtn.addEventListener('click', function(){
    let drawer = document.getElementById('cartDrawer');
    if(drawer && typeof bootstrap !== 'undefined'){
      let offcanvas = bootstrap.Offcanvas.getInstance(drawer);
      if(offcanvas) offcanvas.hide();
    }
    setTimeout(function(){
      let section = document.getElementById('allProducts');
      if(section) section.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  });
}
updateCart();
// ================= CART SYSTEM - END =================

/* ================================================================== */
/*  08 - CONTACT.HTML                                                  */
/*  Appointment Form + Contact Form + My Booked Appointments           */
/* ================================================================== */

// Show message, wait till user sees it, then reset after 3 sec
function showAppointmentMsg(text, bgColor, borderColor, textColor){
  let msgBox = document.getElementById('appointmentMsg');
  msgBox.textContent = text;
  msgBox.style.color = textColor;
  msgBox.style.fontWeight = '700';
  msgBox.style.background = bgColor;
  msgBox.style.padding = '10px';
  msgBox.style.borderRadius = '8px';
  msgBox.style.border = '1px solid ' + borderColor;

  let observer = new IntersectionObserver(function(entries){
    if(entries[0].isIntersecting){
      setTimeout(function(){
        msgBox.textContent = 'Fill this form, we will call you to confirm your appointment.';
        msgBox.style.color = '';
        msgBox.style.fontWeight = '';
        msgBox.style.background = '';
        msgBox.style.padding = '';
        msgBox.style.borderRadius = '';
        msgBox.style.border = '';
      }, 30000);
      observer.disconnect();
    }
  });
  observer.observe(msgBox);
}

// APPOINTMENT FORM - WhatsApp
const apptForm = document.getElementById('appointmentForm');
if(apptForm){
  apptForm.addEventListener('submit', function(e){
    e.preventDefault();
    const clinicNumber = "923152433976";
    let inputs = this.querySelectorAll('.appointment-input');
    let text = "Hello Belleville Dental, I want to book an appointment.%0A%0A" +
      "Name: " + inputs[0].value + "%0A" +
      "Phone: " + inputs[1].value + "%0A" +
      "Service: " + inputs[2].value + "%0A" +
      "Doctor: " + inputs[3].value + "%0A" +
      "Date: " + inputs[4].value + "%0A" +
      "Time: " + inputs[5].value + "%0A" +
      "Message: " + inputs[6].value;

       // Save in Local Storage + Duplicate Check
    let oldData = JSON.parse(localStorage.getItem('appointments') || '[]');

    // Check: appointment
    let alreadyBooked = oldData.find(function(a){
      return a.phone === inputs[1].value && a.date === inputs[4].value && a.time === inputs[5].value;
    });

    // WARRNING MSG SHOW 
          if(alreadyBooked){
      showAppointmentMsg('You have already booked an appointment for this date and time! Please select a different date or time.', '#ffebee', '#ef9a9a', '#d32f2f');
      return;
    }
    oldData.push({ name: inputs[0].value, phone: inputs[1].value, service: inputs[2].value, doctor: inputs[3].value, date: inputs[4].value, time: inputs[5].value, message: inputs[6].value });
    localStorage.setItem('appointments', JSON.stringify(oldData));
    renderAppointments();

    window.open("https://wa.me/" + clinicNumber + "?text=" + text, "_blank");

    // Confirmation Msg Show
    showAppointmentMsg('Your appointment is confirmed! Thank you ' + inputs[0].value + '. WhatsApp is opening, please send the message to complete your booking.', '#e8f5e9', '#a5d6a7', '#2e7d32');
  });
}

// CONTACT FORM - WhatsApp
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const clinicNumber = "923152433976";
    let inputs = this.querySelectorAll('.contact-input');
    let text = "Hello Belleville Dental, New Contact Message.%0A%0A" +
      "Name: " + inputs[0].value + "%0A" +
      "Phone / Email: " + inputs[1].value + "%0A" +
      "Subject: " + inputs[2].value + "%0A" +
      "Message: " + inputs[3].value;
    window.open("https://wa.me/" + clinicNumber + "?text=" + text, "_blank");
    alert('Thank you ' + inputs[0].value + '! WhatsApp is opening, just press Send.');
    this.reset();
  });
}

// ===== MY BOOKED APPOINTMENTS - Show List =====
function renderAppointments(){
  let listBox = document.getElementById('appointmentsList');
  if(!listBox) return;
  let emptyMsg = document.getElementById('noAppointmentsMsg');
  let data = JSON.parse(localStorage.getItem('appointments') || '[]');

  if(data.length === 0){
    listBox.innerHTML = '';
    if(emptyMsg) emptyMsg.style.display = 'block';
    return;
  }
  if(emptyMsg) emptyMsg.style.display = 'none';

  listBox.innerHTML = data.map(function(a, i){
    return '<div class="col-md-6 col-lg-4"><div class="booked-card">'
      + '<button class="booked-delete" onclick="deleteAppointment(' + i + ')" title="Cancel Appointment"><i class="fa-solid fa-trash"></i></button>'
      + '<span class="booked-badge"><i class="fa-solid fa-circle-check"></i> Confirmed</span>'
      + '<h4>' + (a.name || '') + '</h4>'
      + '<p class="booked-phone"><i class="fa-solid fa-phone"></i> ' + (a.phone || '') + '</p>'
      + '<div class="booked-row"><i class="fa-solid fa-tooth"></i><b>Service:</b><span>' + (a.service || '') + '</span></div>'
      + '<div class="booked-row"><i class="fa-solid fa-user-doctor"></i><b>Doctor:</b><span>' + (a.doctor || 'Any Doctor') + '</span></div>'
      + '<div class="booked-row"><i class="fa-solid fa-calendar-days"></i><b>Date:</b><span>' + (a.date || '') + '</span></div>'
      + '<div class="booked-row"><i class="fa-solid fa-clock"></i><b>Time:</b><span>' + (a.time || '') + '</span></div>'
      + (a.message ? '<div class="booked-row"><i class="fa-solid fa-message"></i><b>Note:</b><span>' + a.message + '</span></div>' : '')
      + '</div></div>';
  }).join('');
}

function deleteAppointment(index){
  let data = JSON.parse(localStorage.getItem('appointments') || '[]');
  data.splice(index, 1);
  localStorage.setItem('appointments', JSON.stringify(data));
  renderAppointments();
}

document.addEventListener('DOMContentLoaded', function(){
  renderAppointments();
   let clearBtn = document.getElementById('clearAllAppointments');
  let confirmBox = document.getElementById('clearConfirmBox');
  let yesBtn = document.getElementById('confirmYesBtn');
  let noBtn = document.getElementById('confirmNoBtn');

  if(clearBtn){
    clearBtn.addEventListener('click', function(){
      confirmBox.style.display = 'flex';
      clearBtn.style.display = 'none';
    });
  }
  if(yesBtn){
    yesBtn.addEventListener('click', function(){
      localStorage.removeItem('appointments');
      renderAppointments();
      confirmBox.style.display = 'none';
      clearBtn.style.display = 'inline-block';
    });
  }
  if(noBtn){
    noBtn.addEventListener('click', function(){
      confirmBox.style.display = 'none';
      clearBtn.style.display = 'inline-block';
    });
  }
});

/* ================================================================== */
/*  09 - SITEMAP.HTML                                                 */
/* ================================================================== */

/* ===== DOCTORS CAROUSEL ===== */
document.addEventListener('DOMContentLoaded', function(){
  const section = document.getElementById('team');
  const track = document.getElementById('doctorsTrack');
  if(!section || !track) return;

  //  15 + 15 
  if(!track.dataset.cloned){
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = 'yes';
  }
  const getSetWidth = () => track.scrollWidth / 2;

  let dir = 0, speed = 2.5;
  let isDown = false, startX = 0, startScroll = 0, moved = false;
  let lastTouch = 0;

  // --- DESKTOP: Mouse left / right ---
  section.addEventListener('mousemove', function(e){
    if(window.innerWidth <= 768) return;
    const r = section.getBoundingClientRect();
    const x = e.clientX - r.left;
    if(x < r.width * 0.20){ dir = -1; }
    else if(x > r.width * 0.80){ dir = 1; }
    else { dir = 0; }
  });
  section.addEventListener('mouseleave', function(){ dir = 0; });

  // --- MAIN LOOP ---
  function loop(){
    const isMobile = window.innerWidth <= 768;
    const now = Date.now();
    const touching = isDown || (now - lastTouch < 2500);

    if(isMobile){
      if(!touching){
        track.scrollLeft += 0.6;
      }
    } else {
      if(dir !== 0 && !isDown){
        track.scrollLeft += dir * speed;
      }
    }

    // SEAMLESS WRAP
    const setWidth = getSetWidth();
    if(track.scrollLeft >= setWidth){
      track.scrollLeft -= setWidth;
    } else if(track.scrollLeft < 0){
      track.scrollLeft += setWidth;
    }

    requestAnimationFrame(loop);
  }
  loop();

  // --- SWIPE / DRAG ---
  track.addEventListener('pointerdown', function(e){
    isDown = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
    try{ track.setPointerCapture(e.pointerId); }catch(err){}
  });
  track.addEventListener('pointermove', function(e){
    if(!isDown) return;
    const dx = e.clientX - startX;
    if(Math.abs(dx) > 5) moved = true;
    track.scrollLeft = startScroll - dx;
  });
  function endDrag(){
    isDown = false;
    lastTouch = Date.now();
    if(moved) setTimeout(()=> moved = false, 100);
  }
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('touchstart', function(){ lastTouch = Date.now(); }, {passive:true});
  track.addEventListener('touchend', function(){ lastTouch = Date.now(); }, {passive:true});

  track.addEventListener('click', function(e){
    if(moved) e.preventDefault();
  }, true);
});

/*=========== PRODUCT RATING ============*/
(() => {
  const formBox = document.getElementById('rateFormBox');
  const thanksBox = document.getElementById('rateThanksBox');
  const stars = document.querySelectorAll('.product-star-btn');
  const hint = document.getElementById('rateHint');
  const givenStars = document.getElementById('rateGivenStars');
  if (!formBox || !thanksBox || !stars.length) return;

  const labels = ['', 'Poor - 1 Star', 'Fair - 2 Stars', 'Good - 3 Stars', 'Very Good - 4 Stars', 'Excellent - 5 Stars'];
  const paint = (n) => stars.forEach(s => s.classList.toggle('lit', +s.dataset.star <= n));
  const showThanks = (n) => { formBox.style.display = 'none'; if (givenStars) givenStars.textContent = '★'.repeat(n); thanksBox.style.display = 'block'; };

  //==== LOCALSTORAGE IS COMMENT FOR DEVELOPMENT TEST ====//

  // const saved = +localStorage.getItem('belleville_product_rating') || 0;
  // if (saved >= 1 && saved <= 5) { paint(saved); showThanks(saved); return; }

  stars.forEach((star) => {
    const n = +star.dataset.star;
    star.addEventListener('mouseenter', () => { paint(n); if (hint) hint.textContent = labels[n]; });
    star.addEventListener('mouseleave', () => { paint(0); if (hint) hint.textContent = 'Tap a star to rate'; });
    star.addEventListener('click', () => {
      paint(n);
      // localStorage.setItem('belleville_product_rating', n); // <-- Local Storage after testing uncomment
      showThanks(n);
    });
  });
})();