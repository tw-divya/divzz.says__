/* =========================================================
   Divya Poetry: Poems page script (vanilla, no libraries)
   The lamp theme switch, mobile menu and footer year live in js/script.js
   and are NOT repeated here.
   1 Poem data (single source of truth) | 2 Helpers | 3 Index sidebar
   4 Filtering + collection | 5 Scroll-triggered reveals | 6 Reading view
   ========================================================= */
(function () {
  'use strict';

  /* 1. POEM DATA --------------------------------------------
     TO ADD A POEM: copy one block, give it the next id/no, write the title,
     list its themes (the first is the main theme) and paste the text.
     Blank line = new stanza. Every new line = a new line of the poem.
     The sidebar, counts, filtering and reading view all read from here.

     Hope, Life, Bonds and Society are deliberately not used by any poem yet,
     so those shelves show as empty. To fill one later, add its name to a
     poem's "themes" list. */
  var THEMES = ['All', 'Memory', 'Separation', 'Hope', 'Grief', 'Love', 'Self-discovery', 'Life', 'Bonds', 'Society', 'Humanity', 'Thoughts', 'Gratitude', 'Acceptance'];

  var POEMS = [
    {
      id: 'poem-01', no: 1, title: 'सर्दी', themes: ['Memory', 'Separation'],
      text: `ये सर्दियाँ तेरी याद ले आती हैं
साथ बिताए पलों को लाद ले आती हैं
जो सुलझा नहीं था कभी, वो विवाद ले आती हैं
ये सर्दियाँ तेरी याद ले आती हैं

तुझे भी मेरा ख़याल तो आता होगा
मन में कोई सवाल तो आता होगा
साल में एक बार मेरे नाम की दुआ
डाल तो आता होगा

माना सब मर चुका है
पर उम्मीद तो मरती नहीं है
मैं तो बिखर चुकी हूँ
ये उम्मीद ही है जो बिखरती नहीं है`
    },
    {
      id: 'poem-02', no: 2, title: 'जान', themes: ['Grief', 'Love', 'Separation'],
      text: `जिस दिन जान निकलेगी मेरी
उस दिन मैं सोचना बंद कर दूँगी
बातों को खरोंचना बंद कर दूँगी
आपके ज़ख़्मों को नोचना बंद कर दूँगी

जिस दिन जान निकलेगी मेरी
तुम ज़रूर आना
और ना मिलने का इस बार
कोई बहाना मत बनाना

जिस दिन जान निकलेगी मेरी`
    },
    {
      id: 'poem-03', no: 3, title: 'खुशी को सहना', themes: ['Thoughts', 'Grief', 'Acceptance'],
      text: `तेरी ये एक नज़र मुझे सोने नहीं देती
कमरा बंद करके रोने बैठूँ तो रोने नहीं देती
तक़दीर मुझे तेरे साथ ख़ुद को पिरोने नहीं देती

ग़म झेलने वाले तो ख़ुश रहा करते हैं..
हमें पूछो हम तो ख़ुशी को भी सहा करते हैं`
    },
    {
      id: 'poem-04', no: 4, title: 'रूह', themes: ['Love', 'Thoughts', 'Separation'],
      text: `रूह के बाज़ार में इश्क़ सस्ता बहुत है
तेरे इंतज़ार में मंज़िल कम पर रस्ता बहुत है

यूँ तो मैं ज़रा थम कर साँस ले लूँ
पर क्या करूँ हालत ख़स्ता बहुत है`
    },
    {
      id: 'poem-05', no: 5, title: 'पहाड़', themes: ['Self-discovery'],
      text: `पहाड़ों पे चढ़ के बर्फ़ पे फिसलना चाहती हूँ
ऊँचाइयों में आसमान से मिलना चाहती हूँ
हवाओं में तेज़ी को सिलना चाहती हूँ

मैं कैसे बताऊँ तुम्हें मैं इस घर से
निकलना चाहती हूँ`
    },
    {
      id: 'poem-06', no: 6, title: 'शोर', themes: ['Acceptance', 'Separation', 'Thoughts'],
      text: `चलो मैं हारी और तुम जीत गए
पर अब ख़ुश हूँ कि वो दिन बीत गए

पुरानी क्यों बात करनी अब उसे जाने देते हैं
हमने क्या बुरा किया उसे सबको ये बताने देते हैं`
    },
    {
      id: 'poem-07', no: 7, title: 'पहलगाम', themes: ['Humanity', 'Grief'],
      text: `जन्नत से कश्मीर को ख़ून से रुला दिया
हँसते हुए मासूमों को हमेशा के लिए सुला दिया
माना तुम राम को नहीं मानते
पर क्या इंसानियत को भी नहीं जानते

जिस मिट्टी की तुम सौगंध खाते हो
क्या वो तुम्हें फ़ौलाद बनाती है?
परिवारों का ख़ून बहा कर घर चले आए
क्या तुम्हारी माँ तुम्हें औलाद बुलाती है?

धर्म जाति के अँधेरे में
क्रूरता के बसेरे में
कहाँ तक देख सकोगे
क्या अब मस्जिद में माथा टेक सकोगे?

वो जो घर लौटने की आस में थे
जिनके बच्चे उनके पास में थे
क्या कभी ख़ुद को माफ़ कर पाओगे
अपनी बंदूक पे लगे ख़ून साफ़ कर पाओगे?

भूल को माफ़ी मिल सकती है
जुर्म में माफ़ी नहीं होती
बदलाव के इस दौर में
बदले की आग काफ़ी नहीं होती

इंसानियत से बड़ा मज़हब हो गया
धर्म कौनसा ये तो सवाल ही था
चीर कर देखा ख़ून इनका
दोनों का ख़ून लाल ही था`
    },
    {
      id: 'poem-08', no: 8, title: 'राय', themes: ['Thoughts', 'Acceptance'],
      text: `कोई अपनी कहानी सुनाया करे तो
सुन लिया करो
कोई अपना ग़ुस्सा दिखाया करे तो
सुन लिया करो

कोई बोले दो विकल्पों में से चुनने के लिए
तो समय लेना

कोई करे अच्छाई तुम्हारी
मत सुनना
कोई कहे मुझपे भरोसा करो
मत करना

कोई रखे राय अपनी
हाँ जी ठीक है कह कर
वहाँ से निकल जाना

एक बार जो निकल जाओ
वापस मुड़कर मत आना।`
    },
    {
      id: 'poem-09', no: 9, title: 'आभार', themes: ['Gratitude'],
      text: `अगर बिस्तर से उठ सकते हो
रोज़ सुबह जुट सकते हो
तो सर झुकाया करो
कमियाँ मत गिनाया करो

अगर दोस्तों में शुद्धि है
बुरे समय में बुद्धि है
तो सर झुकाया करो
कमियाँ मत बताया करो`
    },
    {
      id: 'poem-10', no: 10, title: 'कश्ती', themes: ['Separation', 'Love', 'Acceptance'],
      text: `अल्फ़ाज़ क्यों कहेंगे, जो बात आँखें कह गईं
जिस रास्ते पर थे हम, वही मंज़िल कैसे ढह गई
किसने पकड़ा है हाथ किसका,
मेरी कश्ती में बस मैं रह गई।

उसने पूछा तुम तो जा रहे थे
जाना भूल जाते हो क्या
मेरे रवैये से पछता रहे थे
पछताना भूल जाते हो क्या
प्यार तो मुझसे करते हो
ये बताना भूल जाते हो क्या?

ख़ैर बताने से प्यार कहाँ होता है
कश्ती से समंदर पार कहाँ होता है
सीने में तीर मारते हो
और पूछते हो कि वार कहाँ होता है?

क्या करें अब हम मजबूर हो गए
तुझे चाहने में बाक़ी सबसे दूर हो गए
मेरी नज़रों में अब तुम गिर चुके हो।
पर मेरे दिल को तुम मंज़ूर हो गए।

ख़ैर छोड़ो अब वो बात पुरानी
वो मुलाक़ात पुरानी, वो रात पुरानी।
पुराना अब सब कुछ है
बदले तो तुम हो।
मेरी आज भी वही ज़ुबानी
मेरी आज भी वही कहानी।`
    },
    {
      id: 'poem-11', no: 11, title: 'उसूल', themes: ['Self-discovery', 'Acceptance'],
      text: `जिसमें तुम ना हो
वो महफ़िल मेरे पाँव के नीचे है
तू ज़माने के पीछे
ज़माना तेरे पीछे है

समंदर सी जो मुश्किल आ जाए
परेशानी जब परेशानी मेरे हाथों में थमा जाए
तुम मुझे तब जाने देना
ख़ुद को और पीड़ा मत आने देना

ठोकर लगी तो गिर गया
मानो अँधेरे से घिर गया
डरता किसी से नहीं हूँ
पर इस बेचैनी से डर से डर गया

तुम नींद पूरी रखते हो
मैंने कल रात फिर जाग कर बिता दी
सुना है तुमने अपने कमरे से
मेरी वो तस्वीर हटा दी?

बातों की मजबूरी है
फिर भी बातें अधूरी हैं
तुझमें और मुझमें
बस समझ की दूरी है

चल तुझे जाने देते हैं
ख़ुद को एक और जीवन गँवाने देते हैं
तुम जियो अपने उसूलों पर
जीने वाले जीवन गाने देते हैं`
    },
    {
      id: 'poem-12', no: 12, title: 'किस्मत', themes: ['Love', 'Gratitude'],
      text: `सबकी क़िस्मत में प्यार नहीं होता
सबकी क़िस्मत में यार नहीं होता

अगर पूछता है कोई हाल तुम्हारे
या सँवारता है कोई बाल तुम्हारे
तो क़िस्मत वाले हो तुम

अगर कोई पूछता है तुमसे कि
क्या बात है आजकल मुस्कुराते नहीं हो
मन में कोई बात हो अगर
मुझे आजकल बताते नहीं हो
तो क़िस्मत वाले हो तुम

कोई पूछ ले कि आज का दिन कैसा रहा
तुमने आज क्या क्या किया
किसी ने तुमसे कुछ बोला
या तुमने उनसे कुछ कहा
तो क़िस्मत वाले हो तुम

अगर तुम्हारे बिना कोई अल्फ़ाज़ कहे
समझ जाए बात तुम्हारी
तो क़िस्मत वाले हो तुम

पर अफ़सोस
सबकी क़िस्मत में प्यार नहीं होता
सबकी क़िस्मत में यार नहीं होता

अगर कोई हाथ के साथ
दिल भी मिलाता है
जब मन ना हो कुछ खाने का
तो अपने हाथों से खाना खिलाता है
तो क़िस्मत वाले हो तुम

अगर कोई तुम्हारे लिए अपने ग़ुस्से को
प्यार में बदलना जानता हो
अपनी जान और तुम को
एक समान मानता हो
तो क़िस्मत वाले हो तुम

तुमसे बात करने के लिए
अगर किसी को शब्दों की ज़रूरत न पड़े
तो क़िस्मत वाले हो तुम

पर अफ़सोस
सबकी क़िस्मत में प्यार नहीं होता
सबकी क़िस्मत में यार नहीं होता`
    },
    {
      id: 'poem-13', no: 13, title: 'पहली बारिश', themes: ['Memory', 'Love', 'Separation'],
      text: `हर वक़्त हम बेचैन रहते हैं
कारण हमेशा तेरे नैन रहते हैं
डूबने को दुनिया में पानी बहुत है
हमने तेरी आँखों को चुना था
बचपन का हर एक सपना तेरे साथ बुना था

कह दो कि हम तो झूठे हैं
ज़िंदगी के हर एक फ़ैसले से टूटे हैं
आँखें बंद कर लूँ तो मुझे नोच खाती है
यार मुझे पहली मोहब्बत की याद बहुत आती है

पर कब तक किसी को याद करते रहेंगे
हमेशा उसके वापस आने की फ़रियाद करते रहेंगे
इसका कोई तो अंत होगा
या जो भुला दे वो संत होगा?

अब दिल की जगह दिमाग़ लगाने लगे हैं
आस पास के लोग तेरी बातें भुलाने लगे हैं
एक हम ही भटके फिरते हैं
और फिर हर मुश्किल में बुरी तरह गिरते हैं

आँखें बंद कर लूँ तो मुझे नोच खाती है
यार मुझे पहली मोहब्बत की याद बहुत आती है`
    },
    {
      id: 'poem-14', no: 14, title: 'दरिया', themes: ['Separation', 'Love', 'Acceptance'],
      text: `पहले ही अच्छा था कम से कम शहर तो आते थे
पहले ही अच्छा था कम से कम ठहर तो जाते थे
अब तो हमें देखते ही मुँह फेरा करते हो
दिन रात अदाएँ बिखेरा करते हो

शायद ये अय्याशी तुम्हें रास नहीं आती
शायद मेरी ख़ामोशी तुम्हें पास नहीं बुलाती
ख़ैर हम तो दरिया हैं बह जाएँगे
और आप हमारे जीने का ज़रिया ही रह जाएँगे

बस अब तुम्हारी ख़ुशी की ख़्वाहिश है
प्यार वग़ैरह ये सब तो केवल नुमाइश है
हाथ नहीं थामा तो क्या हुआ
कम से कम आँखें मिलने की तो गुंजाइश है

कुछ समय में बिछड़ जाएँगे
एक बार आँख भर के देख लेने दो
ये चेहरा कभी देखूँगी नहीं
बस एक बार अपने आगे दिल को सेक लेने दो

तुम्हारी माशूका की तो क़िस्मत से भी यारी है
तुम्हारे देखने से बनती उसकी हर एक सवारी है
एक बार तुम भी देख लो मुड़ कर हमें
सब कहते हैं कि हमें इश्क़ की बीमारी है

जायज़ है तुम्हारा मुझसे नफ़रत करना
मैंने कभी ख़ुद को पसंद नहीं किया
और जायज़ है मेरा तुम्हारी इस अदा पे भी मरना
पर तुमने शायद दिल के दरवाज़े को बंद नहीं किया

पर अब क्या फ़ायदा
अब आप किसी और के हो चुके हैं
जानते हैं हम
हम आपको हमेशा के लिए खो चुके हैं

चाहे देखा मत कर
बस पास से गुज़र जाया कर
मेरे साथ ना सही
अपनी माशूका के साथ ही मुस्कुराया कर....`
    }
  ];

  /* 2. HELPERS --------------------------------------------- */
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : { matches: true };
  var hasObserver = 'IntersectionObserver' in window;

  function reduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function two(n) { return n < 10 ? '0' + n : String(n); }
  function plural(n) { return n + (n === 1 ? ' poem' : ' poems'); }
  function lines(poem) { return poem.text.split('\n').filter(function (l) { return l.trim() !== ''; }); }
  function inTheme(poem, theme) { return theme === 'All' || poem.themes.indexOf(theme) !== -1; }
  function countFor(theme) { return POEMS.filter(function (p) { return inTheme(p, theme); }).length; }

  var archive = $('archive'), idxWrap = $('idxWrap'), idxList = $('idxList'), idxToggle = $('idxToggle'), idxScrim = $('idxScrim');
  var toolbar = $('toolbar'), statusEl = $('status'), grid = $('grid'), empty = $('empty'), emptyTitle = $('emptyTitle');
  if (!archive || !grid) return;

  var state = { theme: 'All', opener: null, scrollY: 0, closing: false };
  var swapTimer = null;

  /* 3. INDEX SIDEBAR --------------------------------------- */
  function buildIndex() {
    THEMES.forEach(function (name, i) {
      var li = el('li');
      var btn = el('button', 'idx__btn');
      btn.type = 'button';
      btn.setAttribute('data-filter', name);
      btn.setAttribute('aria-pressed', name === state.theme ? 'true' : 'false');
      var n = countFor(name);
      if (n === 0) btn.classList.add('is-empty');
      btn.appendChild(el('span', 'idx__no', two(i + 1)));
      btn.appendChild(el('span', 'idx__name', name));
      btn.appendChild(el('span', 'idx__lead'));
      btn.appendChild(el('span', 'idx__count', String(n)));
      btn.setAttribute('aria-label', name + ', ' + plural(n));
      li.appendChild(btn);
      idxList.appendChild(li);
    });
  }

  function syncIndex() {
    Array.prototype.forEach.call(idxList.querySelectorAll('.idx__btn'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === state.theme ? 'true' : 'false');
    });
  }

  // Open/close the index. Desktop: collapses the panel. Phones: slides the drawer.
  function setIndex(open, moveFocus) {
    archive.classList.toggle('is-collapsed', !open);
    idxToggle.setAttribute('aria-expanded', String(open));
    try { idxWrap.inert = !open; } catch (e) { /* visibility:hidden in CSS covers older browsers */ }
    if (moveFocus) {
      if (open && !wide.matches) {
        var first = idxList.querySelector('.idx__btn[aria-pressed="true"]') || idxList.querySelector('.idx__btn');
        if (first) first.focus();
      } else if (!open) {
        idxToggle.focus();
      }
    }
  }

  idxToggle.addEventListener('click', function () {
    setIndex(archive.classList.contains('is-collapsed'), true);
  });
  idxScrim.addEventListener('click', function () { setIndex(false, true); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !wide.matches && !archive.classList.contains('is-collapsed') && !reader.open) {
      setIndex(false, true);
    }
  });

  // Reset to the sensible default when the screen crosses the desktop breakpoint
  var onResize = function () { setIndex(wide.matches, false); };
  if (wide.addEventListener) wide.addEventListener('change', onResize);
  else if (wide.addListener) wide.addListener(onResize);

  idxList.addEventListener('click', function (e) {
    var btn = e.target.closest('.idx__btn');
    if (!btn) return;
    applyFilter(btn.getAttribute('data-filter'));
    if (!wide.matches) setIndex(false, true);
    var top = toolbar.getBoundingClientRect().top;
    if (top < 0) toolbar.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
  });

  /* 4. FILTERING + COLLECTION ------------------------------ */
  var revealObserver = null;
  if (hasObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target;
        node.style.setProperty('--d', (k * 0.09).toFixed(2) + 's');
        node.classList.remove('is-pending');
        node.classList.add('is-in');
        revealObserver.unobserve(node);
        k += 1;
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }

  function buildEntry(poem) {
    var art = el('article', 'entry');
    art.appendChild(el('p', 'entry__no', 'Folio No. ' + two(poem.no)));

    var h = el('h3', 'entry__title');
    h.lang = 'hi';
    var open = el('button', null, poem.title);
    open.type = 'button';
    open.setAttribute('data-open', poem.id);
    open.setAttribute('aria-haspopup', 'dialog');
    h.appendChild(open);
    art.appendChild(h);
    art.appendChild(el('div', 'entry__rule'));

    var ex = el('p', 'entry__excerpt');
    ex.lang = 'hi';
    lines(poem).slice(0, 2).forEach(function (l) { ex.appendChild(el('span', null, l)); });
    var dots = el('span');
    dots.appendChild(el('i', null, '…'));
    dots.setAttribute('aria-hidden', 'true');
    ex.appendChild(dots);
    art.appendChild(ex);

    var foot = el('div', 'entry__foot');
    var tags = el('ul', 'tags');
    tags.setAttribute('aria-label', 'Themes');
    poem.themes.forEach(function (t) { tags.appendChild(el('li', 'tag', t)); });
    foot.appendChild(tags);
    var cue = el('span', 'entry__open', 'Open poem →');
    cue.setAttribute('aria-hidden', 'true');
    foot.appendChild(cue);
    art.appendChild(foot);
    return art;
  }

  function render() {
    var list = POEMS.filter(function (p) { return inTheme(p, state.theme); });
    grid.textContent = '';
    var animate = revealObserver && !reduced();

    list.forEach(function (poem) {
      var node = buildEntry(poem);
      grid.appendChild(node);
      if (animate) {
        node.classList.add('is-pending');
        revealObserver.observe(node);
      }
    });

    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    if (list.length === 0) emptyTitle.textContent = 'Nothing is filed under “' + state.theme + '” yet';

    statusEl.textContent = (state.theme === 'All' ? 'All poems' : state.theme) + ' · ' + plural(list.length);
  }

  function applyFilter(name) {
    if (name === state.theme) return;
    state.theme = name;
    syncIndex();
    clearTimeout(swapTimer);
    if (reduced()) { render(); return; }
    grid.classList.add('is-swapping');
    swapTimer = setTimeout(function () {
      render();
      grid.classList.remove('is-swapping');
    }, 230);
  }

  grid.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open]');
    if (!trigger) return;
    var id = trigger.getAttribute('data-open');
    var poem = POEMS.filter(function (p) { return p.id === id; })[0];
    if (poem) openReader(poem, trigger);
  });

  /* 6. READING VIEW: the unrolling scroll ------------------ */
  var reader = $('reader'), stage = $('readerStage');
  var rFolio = $('readerFolio'), rTitle = $('readerTitle'), rPoem = $('readerPoem'), rTags = $('readerTags');

  function fillReader(poem) {
    rFolio.textContent = 'Folio No. ' + two(poem.no) + ' of ' + two(POEMS.length);
    rTitle.textContent = poem.title;
    rPoem.textContent = '';
    poem.text.split('\n\n').forEach(function (block) {
      var p = el('p');
      block.split('\n').forEach(function (line, i) {
        if (i) p.appendChild(document.createElement('br'));
        p.appendChild(document.createTextNode(line));
      });
      rPoem.appendChild(p);
    });
    rTags.textContent = '';
    poem.themes.forEach(function (t) { rTags.appendChild(el('li', 'tag', t)); });
  }

  function lockPage() {
    var gap = window.innerWidth - root.clientWidth;
    if (gap > 0) document.body.style.paddingRight = gap + 'px';
    root.classList.add('reader-open');
  }
  function unlockPage() {
    root.classList.remove('reader-open');
    document.body.style.paddingRight = '';
  }

  function openReader(poem, opener) {
    if (reader.open) return;
    state.opener = opener;
    state.scrollY = window.pageYOffset;
    fillReader(poem);
    stage.scrollTop = 0;
    lockPage();
    if (typeof reader.showModal === 'function') reader.showModal();
    else reader.setAttribute('open', '');
    void reader.offsetWidth; // let the closed state paint, so the transition has a start
    reader.classList.add('is-open');
    stage.focus({ preventScroll: true });
  }

  function finishClose() {
    if (typeof reader.close === 'function') reader.close();
    else reader.removeAttribute('open');
    unlockPage();
    state.closing = false;
    // Back to exactly where the visitor was in the same theme (nothing was reset)
    if (Math.abs(window.pageYOffset - state.scrollY) > 1) window.scrollTo(0, state.scrollY);
    if (state.opener && document.contains(state.opener)) state.opener.focus({ preventScroll: true });
  }

  function closeReader() {
    if (!reader.open || state.closing) return;
    state.closing = true;
    reader.classList.remove('is-open');
    if (reduced()) finishClose();
    else setTimeout(finishClose, 950);
  }

  reader.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]') || e.target === stage) closeReader();
  });
  // Escape: the dialog's own "cancel" event, so we can play the closing animation first
  reader.addEventListener('cancel', function (e) { e.preventDefault(); closeReader(); });
  // Fallback for browsers without <dialog>
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && reader.open && typeof reader.showModal !== 'function') closeReader();
  });

  /* START --------------------------------------------------- */
  buildIndex();
  setIndex(wide.matches, false);
  render();
})();
