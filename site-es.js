(function () {
  'use strict';

  var SOURCE_LANGUAGE = 'en';
  var TARGET_LANGUAGE = 'es';
  var TRANSLATION_COOKIE = '/en/es';

  function setCookie(name, value) {
    try {
      var secure = location.protocol === 'https:' ? '; secure' : '';
      document.cookie = name + '=' + value + '; path=/; max-age=31536000; SameSite=Lax' + secure;

      var host = location.hostname;
      if (host && host.indexOf('.') !== -1) {
        document.cookie = name + '=' + value + '; path=/; domain=.' + host + '; max-age=31536000; SameSite=Lax' + secure;
      }
    } catch (error) {
      // Some local previews disallow cookies; the widget can still be loaded manually.
    }
  }

  function translateChromeText() {
    var replacements = {
      'Search the docs': 'Buscar en la documentación',
      'In this component': 'En este componente',
      'Toggle main menu': 'Alternar menú principal',
      'Khronos Vulkan® Tutorial': 'Tutorial de Khronos Vulkan®',
      'Vulkan Documentation Project': 'Proyecto de documentación de Vulkan',
      'Redirect Notice': 'Aviso de redirección',
      'The page you requested has been relocated to': 'La página solicitada se ha trasladado a',
      'Home': 'Inicio',
      'Edit this Page': 'Editar esta página',
      'Table of Contents': 'Tabla de contenido',
      'Contents': 'Contenido',
      'Next': 'Siguiente',
      'Previous': 'Anterior'
    };

    document.querySelectorAll('[placeholder]').forEach(function (element) {
      var text = element.getAttribute('placeholder');
      if (replacements[text]) element.setAttribute('placeholder', replacements[text]);
    });

    document.querySelectorAll('[aria-label], [title], [alt]').forEach(function (element) {
      ['aria-label', 'title', 'alt'].forEach(function (attribute) {
        var text = element.getAttribute(attribute);
        if (replacements[text]) element.setAttribute(attribute, replacements[text]);
      });
    });

    document.querySelectorAll('body *').forEach(function (element) {
      if (element.children.length || !element.textContent) return;
      var trimmed = element.textContent.trim();
      if (!replacements[trimmed]) return;
      element.textContent = element.textContent.replace(trimmed, replacements[trimmed]);
    });
  }

  function protectTechnicalContent() {
    document.querySelectorAll('code, pre, kbd, samp, var').forEach(function (element) {
      element.classList.add('notranslate');
      element.setAttribute('translate', 'no');
    });
  }

  function createTranslationTarget() {
    var target = document.getElementById('google_translate_element');
    if (target) return target;

    target = document.createElement('div');
    target.id = 'google_translate_element';
    target.setAttribute('aria-hidden', 'true');
    target.style.position = 'absolute';
    target.style.left = '-9999px';
    target.style.width = '1px';
    target.style.height = '1px';
    target.style.overflow = 'hidden';
    document.body.appendChild(target);
    return target;
  }

  function loadGoogleTranslator() {
    if (window.google && window.google.translate) return;
    if (document.getElementById('google-translate-loader')) return;

    window.googleTranslateElementInit = function () {
      new window.google.translate.TranslateElement({
        pageLanguage: SOURCE_LANGUAGE,
        includedLanguages: TARGET_LANGUAGE,
        autoDisplay: false,
        multilanguagePage: true
      }, 'google_translate_element');
    };

    var script = document.createElement('script');
    script.id = 'google-translate-loader';
    script.async = true;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(script);
  }

  function initSpanishSite() {
    document.documentElement.lang = TARGET_LANGUAGE;
    document.documentElement.classList.add('translated-es');
    setCookie('googtrans', TRANSLATION_COOKIE);
    protectTechnicalContent();
    translateChromeText();
    createTranslationTarget();
    loadGoogleTranslator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSpanishSite);
  } else {
    initSpanishSite();
  }
}());
