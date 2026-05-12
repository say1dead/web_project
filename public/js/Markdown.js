//Markdown.js
//Страница с Markdown редактором и предпросмотром.
//Здесь используются две сторонние библиотеки:
//1) markdown-it - для парсинга Markdown-разметки в HTML.
//2) EasyMDE - для удобного редактирования Markdown с тулбаром и подсветкой.
//Обе библиотеки подключаются через CDN в HTML и доступны как window.markdownit и глобальный конструктор EasyMDE.

document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.getElementById("md-input");
  const preview = document.getElementById("md-preview");

  const saveBtn = document.getElementById("markdown-save-btn");
  const clearBtn = document.getElementById("markdown-clear-btn");

  // Ключ для сохранения Markdown-черновика в localStorage
  const STORAGE_KEY = "markdown-draft";

  //Инициализируем markdown-it:
  //- breaks: переносы строк в исходном Markdown превращаются в <br>,
  //- linkify: автоматическое превращение URL-строк в кликабельные ссылки.
  const md = window.markdownit({
    breaks: true,
    linkify: true,
  });

  //Инициализация EasyMDE:
  //- отключена проверка орфографии (spellChecker: false),
  //- включен автофокус на редакторе (autofocus: true),
  //- набор кнопок для тулбара,
  //- убрана строка статуса (status: false).
  const easyMDE = new EasyMDE({
    element: textarea,
    spellChecker: false,
    autofocus: true,
    toolbar: [
      "bold",
      "italic",
      "heading",
      "|",
      "quote",
      "unordered-list",
      "ordered-list",
      "|",
      "link",
      "code",
    ],
    status: false,
  });

  //Стартовый пример разметки
  const initialText = `# Escape from Tarkov - заметки

## План квестов
- Слежка (Улицы Таркова)
- Стрелок от бога (Берег)
- Инициация (Таможня)

## Чек-лист перед рейдом
1. Починить броню.
2. Взять гранаты.
3. Взять зеленый фаер.
4. Взять ключ от 215 Pinewood.

## Полезные патроны 
- 5.45x39 БС ГС
- 7.62x39 БП ГЖ
- 7.62x51 М80
`;

  // При загрузке страницы пытаемся восстановить сохранённый черновик
  // из localStorage. Если сохранённого текста нет — показываем пример.
  const savedDraft = localStorage.getItem(STORAGE_KEY);
  if (savedDraft && savedDraft.trim().length > 0) {
    easyMDE.value(savedDraft);
  } else {
    easyMDE.value(initialText);
  }

  //Рендер Markdown → HTML в блок предпросмотра
  function renderPreview() {
    const raw = easyMDE.value();
    const html = md.render(raw);
    preview.innerHTML = html;
  }

  renderPreview();

  //Рендер при каждом изменении
  easyMDE.codemirror.on("change", renderPreview);

  //Кнопка сохранить
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const content = easyMDE.value();
      localStorage.setItem(STORAGE_KEY, content);
      alert("Черновик Markdown сохранён в localStorage.");
    });
  }

  //Кнопка удалить
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      easyMDE.value("");
      renderPreview();
      alert("Сохранённый черновик удалён.");
    });
  }
});


