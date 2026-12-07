import {
  AZURE_PRIVACY_URL, NCMEC_CYBERTIPLINE_URL, SIGHTENGINE_URL, TE_PROTEJO_URL,
} from '/lib/privacyServices.js';
import { CONTACT_EMAIL } from '/lib/siteConfig.js';
import { renderFooter } from '/lib/flow/footer.js';

const SERVICES = [
  { name: 'sightengine', url: SIGHTENGINE_URL },
  { name: 'azure', url: AZURE_PRIVACY_URL },
];

// VERIFICAR: the Hindi text is a draft and needs review by a speaker.
const STRINGS = {
  es: {
    skip: 'Saltar al contenido',
    docTitle: 'Privacidad | VeraShield',
    title: 'Cómo protegemos tu privacidad',
    s1: 'Qué pasa cuando subes una imagen',
    flow: [
      'Tú subes la imagen.',
      'VeraShield la recibe de forma temporal en su servidor, solo para enviarla al análisis.',
      'Antes de abrir el selector de archivos te preguntamos si la imagen o el video muestra a alguien menor de 18 años, o que podría serlo, sin ropa, con poca ropa o en una situación sexual o íntima (aunque sea falso o de otra persona). Si respondes que sí, o que no estás segura o seguro, el selector no se abre y no se analiza nada. Si respondes que no, al elegir una foto tu propio dispositivo la revisa por segunda vez para ver si parece mostrar desnudez o contenido íntimo o sexual. Esa revisión se hace en tu teléfono o computadora: la imagen no se muestra en pantalla ni se envía a ningún servidor para ello. Si la revisión lo detecta, o no se puede completar, el análisis se bloquea, la imagen se descarta de inmediato y no se envía a ningún servicio.',
      'Si la revisión no encuentra nada, la imagen se envía a Sightengine para el análisis. Si Sightengine falla, puede usarse Azure AI Content Safety como respaldo.',
      'El resultado regresa a tu pantalla.',
      'Para evitar abusos, el servidor cuenta brevemente cuántos análisis se piden desde una misma conexión, con una huella que no permite recuperar la dirección, y lo olvida en pocos minutos.',
      'VeraShield no conserva tu imagen: no tiene ninguna base de datos de imágenes.',
    ],
    s1note: 'VeraShield no tiene base de datos de imágenes. No guardamos tus imágenes de forma permanente.',
    s2: 'Servicios externos que usamos',
    th: ['Servicio', 'Para qué', 'Su política de privacidad'],
    services: {
      sightengine: ['Sightengine (Kozelo SAS, París, Francia)', 'Detectar si la imagen fue manipulada con IA'],
      azure: ['Microsoft Azure AI Content Safety', 'Detección de respaldo, solo si Sightengine no responde'],
    },
    s2note: 'Estos servicios reciben la imagen temporalmente para procesarla. Tienen sus propias políticas de datos, que puedes revisar en los links.',
    s3: 'Qué NO hacemos',
    nots: [
      'No guardamos tus imágenes de forma permanente.',
      'No tenemos cuentas de usuario ni perfiles.',
      'No compartimos tus datos con autoridades, salvo que una orden judicial lo exija. Y como no guardamos tus imágenes, casi no tendríamos nada que entregar. Tú decides si denunciar.',
      'VeraShield no usa tus imágenes para entrenar modelos de IA.',
    ],
    s4: 'Qué pasa si hay contenido ilegal',
    s4p: ['VeraShield no guarda las imágenes que subes ni las revisa, así que no puede reportarlas por ti.',
      'Si encuentras material que involucra abuso sexual de menores, no lo descargues ni lo reenvíes. Puedes reportarlo tú en'],
    s4links: [['NCMEC CyberTipline', NCMEC_CYBERTIPLINE_URL], ['Te Protejo México', TE_PROTEJO_URL]],
    s4and: ' o en ',
    arco: {
      title: 'Quién es responsable y cómo ejercer tus derechos (ARCO)',
      whoH: 'Responsable',
      who: 'El responsable del tratamiento de datos es el proyecto VeraShield. Puedes escribirnos a',
      whatH: 'Qué datos tratamos y para qué',
      what: [
        'No te pedimos nombre, edad ni cuenta.',
        'La imagen o el video que tú decides subir se usa solo de forma momentánea, para obtener el análisis. El resultado vuelve a tu pantalla.',
        'Para evitar abusos contamos brevemente cuántos análisis se piden desde una misma conexión, sin guardar la dirección.',
        'Lo que escribes en la carta o en el reporte PDF se queda en tu navegador: no se envía a VeraShield.',
      ],
      transferH: 'A quién se envía la imagen',
      transfer: 'Para analizarla, VeraShield envía la imagen a Sightengine (Kozelo SAS, Francia) y, solo si ese servicio falla, a Microsoft Azure AI Content Safety. Eso significa que la imagen sale de tu país y puede procesarse en otros países. Según las políticas publicadas por esos servicios (consultadas el 7 de diciembre de 2026): Sightengine usa lo que recibe solo para devolver el resultado, lo elimina después de procesarlo y no lo usa para entrenar sus modelos; Microsoft indica que no guarda las imágenes que analiza ni las usa para entrenar sus modelos. Son políticas de esos servicios y pueden cambiar: puedes leerlas en los enlaces de la tabla.',
      rightsH: 'Tus derechos: acceso, rectificación, cancelación y oposición',
      rights: [
        'Tienes derecho a acceder a tus datos, a corregirlos, a pedir que se borren y a oponerte a que se usen (derechos ARCO).',
        'Como VeraShield no guarda tus imágenes ni tus datos personales, normalmente no tiene nada que mostrarte, corregir o borrar. Aun así, puedes escribirnos y te responderemos.',
        'Para oponerte, basta con no subir nada: el análisis es opcional y puedes cerrar la página cuando quieras.',
        'Si nos escribes, cuéntanos qué derecho quieres ejercer y a qué se refiere. No nos mandes la imagen por correo.',
        'Si eres menor de edad puedes escribirnos tú, y una persona adulta de confianza puede ayudarte.',
        'Si crees que tus datos se trataron mal, puedes acudir a la autoridad de protección de datos de tu país.',
      ],
    },
    s5: 'Contacto',
    s5p: '¿Tienes preguntas sobre privacidad? Escríbenos a:',
    s5missing: '[correo por confirmar]',
  },
  en: {
    skip: 'Skip to content',
    docTitle: 'Privacy | VeraShield',
    title: 'How we protect your privacy',
    s1: 'What happens when you upload an image',
    flow: [
      'You upload the image.',
      'VeraShield receives it temporarily on its server, only to send it for analysis.',
      'Before the file picker opens we ask whether the image or video shows someone under 18, or who could be under 18, without clothes, with very little clothing or in a sexual or intimate situation (even if it is fake or belongs to someone else). If you answer yes, or that you are not sure, the picker does not open and nothing is analyzed. If you answer no, when you choose a photo your own device checks it a second time to see whether it seems to show nudity or intimate or sexual content. That check runs on your phone or computer: the image is not shown on screen or sent to any server for it. If the check detects it, or cannot be completed, the analysis is blocked, the image is discarded at once and is not sent to any service.',
      'If the check finds nothing, the image is sent to Sightengine for analysis. If Sightengine fails, Azure AI Content Safety may be used as a backup.',
      'The result comes back to your screen.',
      'To prevent abuse, the server briefly counts how many analyses are requested from the same connection, using a fingerprint that cannot be turned back into the address, and forgets it within minutes.',
      'VeraShield does not keep your image: it has no image database.',
    ],
    s1note: 'VeraShield has no image database. We do not store your images permanently.',
    s2: 'External services we use',
    th: ['Service', 'What for', 'Their privacy policy'],
    services: {
      sightengine: ['Sightengine (Kozelo SAS, Paris, France)', 'Detect whether the image was manipulated with AI'],
      azure: ['Microsoft Azure AI Content Safety', 'Backup detection, only if Sightengine does not respond'],
    },
    s2note: 'These services receive the image temporarily to process it. They have their own data policies, which you can review at the links.',
    s3: 'What we do NOT do',
    nots: [
      'We do not store your images permanently.',
      'We have no user accounts or profiles.',
      'We do not share your data with authorities unless a court order requires it. And since we do not keep your images, we would have almost nothing to hand over. You decide whether to report.',
      'VeraShield does not use your images to train AI models.',
    ],
    s4: 'What happens if there is illegal content',
    s4p: ['VeraShield does not store the images you upload or review them, so it cannot report them for you.',
      'If you find material involving child sexual abuse, do not download or forward it. You can report it yourself to the'],
    s4links: [['NCMEC CyberTipline', NCMEC_CYBERTIPLINE_URL], ['Te Protejo México', TE_PROTEJO_URL]],
    s4and: ' or to ',
    arco: {
      title: 'Who is responsible and how to use your rights (ARCO)',
      whoH: 'Who is responsible',
      who: 'The party responsible for processing data is the VeraShield project. You can write to us at',
      whatH: 'What data we handle and why',
      what: [
        'We do not ask for your name, age or an account.',
        'The image or video you choose to upload is used only for a moment, to get the analysis. The result comes back to your screen.',
        'To prevent abuse we briefly count how many analyses are requested from the same connection, without keeping the address.',
        'What you type in the letter or the PDF report stays in your browser: it is not sent to VeraShield.',
      ],
      transferH: 'Who the image is sent to',
      transfer: 'To analyze it, VeraShield sends the image to Sightengine (Kozelo SAS, France) and, only if that service fails, to Microsoft Azure AI Content Safety. This means the image leaves your country and may be processed in other countries. According to the policies those services publish (read on December 7, 2026): Sightengine uses what it receives only to return the result, deletes it after processing and does not use it to train its models; Microsoft states it does not store the images it analyzes or use them to train its models. These are the services\' own policies and they can change: you can read them at the links in the table.',
      rightsH: 'Your rights: access, rectification, cancellation and objection',
      rights: [
        'You have the right to access your data, correct it, ask for it to be deleted and object to its use (ARCO rights).',
        'Because VeraShield does not keep your images or your personal data, it normally has nothing to show you, correct or delete. Even so, you can write to us and we will answer.',
        'To object, it is enough not to upload anything: the analysis is optional and you can close the page whenever you want.',
        'If you write to us, tell us which right you want to use and what it is about. Do not send the image by email.',
        'If you are a minor you can write to us yourself, and a trusted adult can help you.',
        'If you think your data was mishandled, you can go to the data protection authority of your country.',
      ],
    },
    s5: 'Contact',
    s5p: 'Questions about privacy? Write to us at:',
    s5missing: '[email to be confirmed]',
  },
  hi: {
    skip: 'सामग्री पर जाएँ',
    docTitle: 'गोपनीयता | VeraShield',
    title: 'हम आपकी गोपनीयता की रक्षा कैसे करते हैं',
    s1: 'इमेज अपलोड करने पर क्या होता है',
    flow: [
      'आप इमेज अपलोड करते हैं।',
      'VeraShield इसे अस्थायी रूप से अपने सर्वर पर प्राप्त करता है, केवल विश्लेषण के लिए भेजने हेतु।',
      'फ़ाइल चुनने की विंडो खुलने से पहले हम पूछते हैं कि क्या तस्वीर या वीडियो में 18 वर्ष से कम उम्र का कोई व्यक्ति, या ऐसा व्यक्ति जो इससे कम उम्र का हो सकता है, बिना कपड़ों, बहुत कम कपड़ों में या किसी यौन या अंतरंग स्थिति में दिखता है (भले ही वह नकली हो या किसी और की हो)। अगर आप हाँ कहते हैं, या कहते हैं कि आपको पक्का नहीं पता, तो वह विंडो नहीं खुलती और कुछ भी विश्लेषित नहीं होता। अगर आप नहीं कहते हैं, तो फ़ोटो चुनते ही आपका अपना डिवाइस उसे दूसरी बार जाँचता है कि क्या उसमें नग्नता या अंतरंग या यौन सामग्री लगती है। यह जाँच आपके फ़ोन या कंप्यूटर पर होती है: इसके लिए तस्वीर स्क्रीन पर नहीं दिखाई जाती और किसी सर्वर को नहीं भेजी जाती। अगर जाँच में ऐसा पता चलता है, या जाँच पूरी नहीं हो पाती, तो विश्लेषण रोक दिया जाता है, तस्वीर तुरंत हटा दी जाती है और किसी सेवा को नहीं भेजी जाती।',
      'अगर जाँच में कुछ नहीं मिलता, तो तस्वीर विश्लेषण के लिए Sightengine को भेजी जाती है। Sightengine विफल हो तो बैकअप के रूप में Azure AI Content Safety का उपयोग हो सकता है।',
      'नतीजा आपकी स्क्रीन पर लौट आता है।',
      'दुरुपयोग रोकने के लिए सर्वर एक ही कनेक्शन से माँगी गई जाँचों को थोड़ी देर गिनता है, ऐसे फ़िंगरप्रिंट से जिससे पता वापस नहीं निकाला जा सकता, और कुछ मिनट में भूल जाता है।',
      'VeraShield आपकी इमेज नहीं रखता: उसके पास इमेज का कोई डेटाबेस नहीं है।',
    ],
    s1note: 'VeraShield के पास इमेज का कोई डेटाबेस नहीं है। हम आपकी इमेज स्थायी रूप से सेव नहीं करते।',
    s2: 'हम जो बाहरी सेवाएँ इस्तेमाल करते हैं',
    th: ['सेवा', 'किसलिए', 'उनकी गोपनीयता नीति'],
    services: {
      sightengine: ['Sightengine (Kozelo SAS, पेरिस, फ़्रांस)', 'यह पहचानना कि इमेज AI से बदली गई है या नहीं'],
      azure: ['Microsoft Azure AI Content Safety', 'बैकअप पहचान, केवल तब जब Sightengine जवाब न दे'],
    },
    s2note: 'ये सेवाएँ इमेज को प्रोसेस करने के लिए अस्थायी रूप से प्राप्त करती हैं। उनकी अपनी डेटा नीतियाँ हैं, जिन्हें आप लिंक पर देख सकते हैं।',
    s3: 'हम क्या नहीं करते',
    nots: [
      'हम आपकी इमेज स्थायी रूप से सेव नहीं करते।',
      'हमारे यहाँ कोई यूज़र अकाउंट या प्रोफ़ाइल नहीं है।',
      'हम आपका डेटा अधिकारियों के साथ साझा नहीं करते, जब तक अदालत का आदेश ऐसा न माँगे। और क्योंकि हम आपकी तस्वीरें नहीं रखते, हमारे पास सौंपने को लगभग कुछ नहीं होगा। शिकायत करना है या नहीं, यह आप तय करते हैं।',
      'VeraShield आपकी इमेज का उपयोग AI मॉडल ट्रेन करने के लिए नहीं करता।',
    ],
    s4: 'अवैध सामग्री मिलने पर क्या होता है',
    s4p: ['VeraShield आपकी अपलोड की इमेज न सेव करता है न उन्हें देखता है, इसलिए वह आपकी ओर से रिपोर्ट नहीं कर सकता।',
      'अगर आपको बच्चों के यौन शोषण से जुड़ी सामग्री मिले, तो उसे डाउनलोड या फ़ॉरवर्ड न करें। आप खुद यहाँ रिपोर्ट कर सकते हैं:'],
    s4links: [['NCMEC CyberTipline', NCMEC_CYBERTIPLINE_URL], ['Te Protejo México', TE_PROTEJO_URL]],
    s4and: ' या ',
    arco: {
      title: 'ज़िम्मेदार कौन है और अपने अधिकार कैसे इस्तेमाल करें (ARCO)',
      whoH: 'ज़िम्मेदार कौन',
      who: 'डेटा के प्रसंस्करण की ज़िम्मेदारी VeraShield परियोजना की है। आप हमें यहाँ लिख सकते हैं',
      whatH: 'हम कौन सा डेटा संभालते हैं और क्यों',
      what: [
        'हम आपसे नाम, उम्र या अकाउंट नहीं माँगते।',
        'जो तस्वीर या वीडियो आप अपलोड करने का फ़ैसला करते हैं, उसका उपयोग केवल कुछ पल के लिए, जाँच का नतीजा पाने के लिए होता है। नतीजा आपकी स्क्रीन पर लौट आता है।',
        'दुरुपयोग रोकने के लिए हम थोड़ी देर गिनते हैं कि एक ही कनेक्शन से कितनी जाँचें माँगी गईं, पता सहेजे बिना।',
        'आप पत्र या PDF रिपोर्ट में जो लिखते हैं वह आपके ब्राउज़र में रहता है: वह VeraShield को नहीं भेजा जाता।',
      ],
      transferH: 'तस्वीर किसे भेजी जाती है',
      transfer: 'जाँच के लिए VeraShield तस्वीर को Sightengine (Kozelo SAS, फ़्रांस) को भेजता है और, केवल तब जब वह सेवा विफल हो, Microsoft Azure AI Content Safety को। इसका मतलब है कि तस्वीर आपके देश से बाहर जाती है और दूसरे देशों में प्रोसेस हो सकती है। इन सेवाओं की प्रकाशित नीतियों के अनुसार (7 दिसंबर 2026 को पढ़ी गईं): Sightengine जो पाता है उसका उपयोग केवल नतीजा लौटाने के लिए करता है, प्रोसेस के बाद उसे मिटा देता है और अपने मॉडल प्रशिक्षित करने में नहीं लगाता; Microsoft बताता है कि वह जाँची गई तस्वीरें सहेजता नहीं और अपने मॉडल प्रशिक्षित करने में नहीं लगाता। ये उन सेवाओं की अपनी नीतियाँ हैं और बदल सकती हैं: आप इन्हें तालिका के लिंक पर पढ़ सकते हैं।',
      rightsH: 'आपके अधिकार: पहुँच, सुधार, मिटाना और आपत्ति',
      rights: [
        'आपको अपने डेटा तक पहुँचने, उसे सुधारने, मिटवाने और उसके उपयोग पर आपत्ति करने का अधिकार है (ARCO अधिकार)।',
        'क्योंकि VeraShield आपकी तस्वीरें या व्यक्तिगत डेटा नहीं रखता, उसके पास आम तौर पर दिखाने, सुधारने या मिटाने को कुछ नहीं होता। फिर भी आप हमें लिख सकते हैं और हम जवाब देंगे।',
        'आपत्ति के लिए कुछ भी अपलोड न करना काफ़ी है: जाँच वैकल्पिक है और आप जब चाहें पेज बंद कर सकते हैं।',
        'अगर आप हमें लिखें, तो बताएँ कि आप कौन सा अधिकार इस्तेमाल करना चाहते हैं और वह किस बारे में है। तस्वीर ईमेल से न भेजें।',
        'अगर आप नाबालिग हैं तो आप खुद हमें लिख सकते हैं, और कोई भरोसेमंद वयस्क आपकी मदद कर सकता है।',
        'अगर आपको लगे कि आपके डेटा का गलत इस्तेमाल हुआ, तो आप अपने देश के डेटा संरक्षण प्राधिकरण के पास जा सकते हैं।',
      ],
    },
    s5: 'संपर्क',
    s5p: 'गोपनीयता के बारे में सवाल? हमें लिखें:',
    s5missing: '[ईमेल की पुष्टि बाकी है]',
  },
};

const page = document.getElementById('privacy-page');
const langBtns = document.querySelectorAll('.lang-btn');
let lang = initialLang();

function initialLang() {
  const asked = new URLSearchParams(location.search).get('lang');
  const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return [asked, nav].find((l) => STRINGS[l]) || 'es';
}

function el(tag, text, className) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (className) n.className = className;
  return n;
}

function extLink(href, text) {
  const a = el('a', text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function section(heading, ...children) {
  const s = el('section', '', 'privacy-section');
  s.appendChild(el('h2', heading, 'section-heading'));
  s.append(...children);
  return s;
}

function render() {
  const t = STRINGS[lang];
  document.documentElement.lang = lang;
  document.title = t.docTitle;
  document.getElementById('skip-link').textContent = t.skip;
  langBtns.forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  const h1 = el('h1', t.title, 'hero-title');

  // 1. Flow diagram: numbered steps with arrows (plain DOM + CSS, no library)
  const flow = el('ol', '', 'flow-steps');
  t.flow.forEach((step) => flow.appendChild(el('li', step)));
  const s1 = section(t.s1, flow, el('p', t.s1note, 'privacy-note-box'));

  // 2. External services table
  const table = el('table', '', 'privacy-table');
  const head = el('tr');
  t.th.forEach((h) => { const c = el('th', h); c.scope = 'col'; head.appendChild(c); });
  table.appendChild(el('thead')).appendChild(head);
  const body = el('tbody');
  SERVICES.forEach(({ name, url }) => {
    const [service, why] = t.services[name];
    const row = el('tr');
    const policy = el('td');
    policy.appendChild(extLink(url, url.replace(/^https:\/\//, '')));
    row.append(el('td', service), el('td', why), policy);
    body.appendChild(row);
  });
  table.appendChild(body);
  const wrap = el('div', '', 'privacy-table-wrap');
  wrap.appendChild(table);
  const s2 = section(t.s2, wrap, el('p', t.s2note, 'privacy-note-box'));

  // 3. What we do NOT do
  const nots = el('ul', '', 'privacy-nots');
  t.nots.forEach((n) => nots.appendChild(el('li', n)));
  const s3 = section(t.s3, nots);

  // 4. Illegal content
  const p2 = el('p', t.s4p[1] + ' ');
  p2.append(extLink(t.s4links[0][1], t.s4links[0][0]), t.s4and, extLink(t.s4links[1][1], t.s4links[1][0]), '.');
  const s4 = section(t.s4, el('p', t.s4p[0]), p2);

  // 4b. Who is responsible, what is done with the image, and the ARCO rights
  const mailLink = el('a', CONTACT_EMAIL);
  mailLink.href = 'mailto:' + CONTACT_EMAIL;
  const who = el('p', t.arco.who + ' ');
  who.append(mailLink, '.');
  const listOf = (items) => { const ul = el('ul', '', 'privacy-nots'); items.forEach((x) => ul.appendChild(el('li', x))); return ul; };
  const sArco = section(t.arco.title,
    el('h3', t.arco.whoH), who,
    el('h3', t.arco.whatH), listOf(t.arco.what),
    el('h3', t.arco.transferH), el('p', t.arco.transfer),
    el('h3', t.arco.rightsH), listOf(t.arco.rights));

  // 5. Contact
  const contact = el('p', t.s5p + ' ');
  if (CONTACT_EMAIL) {
    const a = el('a', CONTACT_EMAIL);
    a.href = 'mailto:' + CONTACT_EMAIL;
    contact.appendChild(a);
  } else {
    contact.appendChild(el('strong', t.s5missing));
  }
  const s5 = section(t.s5, contact);

  page.replaceChildren(h1, s1, s2, s3, s4, sArco, s5);
  renderFooter(document.getElementById('site-footer'), { lang, current: 'privacy' });
}

langBtns.forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; render(); }));
render();
