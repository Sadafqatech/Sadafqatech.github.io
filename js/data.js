(function (global) {
  "use strict";

  var SUITE_RUNS = [
    {
      id: "web-mobile",
      name: "Web & Mobile QA (iOS / Android)",
      badge: "BANKING UI",
      domain: "web-mobile",
      durationMs: 130,
      checks: [
        "Сценарии заявки «Онлайн-кредит» на Web и мобильных устройствах — пройдено",
        "Валидация обязательных полей, шагов анкеты и экранов подтверждения — пройдено",
        "Предрелизное регрессионное и исследовательское тестирование — пройдено"
      ]
    },
    {
      id: "api-logs",
      name: "Postman API & Анализ мобильных логов",
      badge: "API · LOGS",
      domain: "api-logs",
      durationMs: 145,
      checks: [
        "Интеграция frontend–backend и ответы кредитного скоринга в Postman — пройдено",
        "Проверка корректности клиентских данных во внутренних продуктах — пройдено",
        "Трассировка и локализация дефектов по мобильным логам — пройдено"
      ]
    },
    {
      id: "docs-scrum",
      name: "Jira · Тест-документация · Agile Scrum",
      badge: "PROCESS",
      domain: "docs-scrum",
      durationMs: 115,
      checks: [
        "Тест-кейсы, чек-листы и баг-репорты с логами и шагами в Jira — пройдено",
        "Участие в grooming, daily stand-ups и ретроспективах Scrum-команды — пройдено",
        "Приоритезация критичных дефектов перед релизом продукта — пройдено"
      ]
    },
    {
      id: "automation",
      name: "Java · Selenium WebDriver · TestNG",
      badge: "AUTO BASE",
      domain: "automation",
      durationMs: 150,
      checks: [
        "Базовые автотесты UI с использованием Java и Selenium WebDriver — пройдено",
        "Поиск элементов DOM с помощью XPath и CSS-селекторов — пройдено",
        "Структурирование и запуск наборов тестов во фреймворке TestNG — пройдено"
      ]
    }
  ];

  var EXPERIENCE_CASES = [
    {
      id: "eskhata-web-mobile",
      company: "ОАО «Банк Эсхата»",
      role: "Manual QA Engineer — продукт «Онлайн-кредит»",
      period: "01/2024 – настоящее время",
      location: "Худжанд, Таджикистан",
      domains: ["web-mobile"],
      skills: ["Web-тестирование", "Mobile (Android & iOS)", "Функциональное тестирование", "Нефункциональное тестирование", "Регрессионное тестирование", "Exploratory Testing"],
      summary: "Комплексное тестирование ключевого банковского продукта «Онлайн-кредит» на веб-платформе и в мобильных приложениях Android & iOS.",
      highlights: [
        "Провожу функциональное, нефункциональное и исследовательское тестирование сценариев оформления заявки.",
        "Выполняю полный регрессионный прогон перед каждым релизом на Android, iOS и Web.",
        "Сверяю отображение пользовательских статусов, расчётов и валидации форм на разных экранах."
      ],
      dialogDetails: {
        context: "Один из крупнейших банков Таджикистана. Продукт «Онлайн-кредит» работает одновременно на веб-клиенте и нативных/мобильных клиентах (Android и iOS), где цена ошибки в анкете или статусе заявки критична для клиента.",
        approach: [
          "Декомпозиция пользовательских путей: от первичного расчёта и загрузки данных до отправки заявки и получения решения.",
          "Проверка граничных значений, нестабильной сети, повторных нажатий и согласованности состояний интерфейса.",
          "Фиксация регрессионных наборов для быстрого контроля критичных флоу перед выпуском релизов."
        ],
        stack: ["Web", "Android", "iOS", "Функциональное QA", "Регресс", "Exploratory"]
      }
    },
    {
      id: "eskhata-api-logs",
      company: "ОАО «Банк Эсхата»",
      role: "Тестирование API, кредитного скоринга и логов",
      period: "01/2024 – настоящее время",
      location: "Худжанд, Таджикистан",
      domains: ["api-logs"],
      skills: ["Postman (REST API)", "Интеграционное тестирование", "Мобильные логи", "Взаимодействие Frontend–Backend"],
      summary: "Проверка интеграций между клиентом и сервером через Postman, анализ мобильных логов и контроль точности ответов скоринга.",
      highlights: [
        "Тестирую REST API банковских сервисов в Postman и проверяю ответы кредитного скоринга.",
        "Тестирую внутренние банковские продукты на корректность клиентских данных и статусов.",
        "Разбираю мобильные логи, чтобы точно отделять проблемы клиента от ошибок бэкенда при заведении багов."
      ],
      dialogDetails: {
        context: "В банковских приложениях важно проверять не только интерфейс, но и сами запросы/ответы между мобильным клиентом, веб-интерфейсом и сервисами скоринга.",
        approach: [
          "Изолированная проверка эндпоинтов в Postman: коды ответов, обязательные поля, обработка невалидных payload и таймаутов.",
          "Сопоставление данных во внутренних банковских продуктах с отображением на фронтенде.",
          "Сбор и анализ мобильных логов для ускорения диагностики разработчиками."
        ],
        stack: ["Postman", "REST API", "Мобильные логи", "Интеграционное тестирование"]
      }
    },
    {
      id: "eskhata-jira-scrum",
      company: "ОАО «Банк Эсхата»",
      role: "Тест-документация, Jira и работа в Agile Scrum",
      period: "01/2024 – настоящее время",
      location: "Худжанд, Таджикистан",
      domains: ["docs-scrum"],
      skills: ["Тест-кейсы", "Чек-листы", "Баг-репорты (Jira)", "Agile / Scrum"],
      summary: "Ведение тестовой документации и жизненного цикла дефектов в Jira внутри Scrum-команды.",
      highlights: [
        "Разрабатываю подробные тест-кейсы, чек-листы и воспроизводимые баг-репорты с логами и скриншотами в Jira.",
        "Активно участвую в Scrum-церемониях: grooming задач, daily stand-ups и ретроспективах.",
        "Помогаю уточнять критерии приёмки и выявлять логические нестыковки на этапе обсуждения фич."
      ],
      dialogDetails: {
        context: "Прозрачность тестирования внутри кросс-функциональной банковской команды напрямую снижает количество возвратов из продакшена и экономит время разработки.",
        approach: [
          "Чёткая структура баг-репортов в Jira: окружение, предусловия, шаги, фактический и ожидаемый результат, прикреплённый лог.",
          "Подготовка чек-листов под новые задачи ещё на стадии grooming.",
          "Совместный разбор причин дефектов и улучшение релизного процесса на ретроспективах."
        ],
        stack: ["Jira", "Тест-кейсы", "Чек-листы", "Баг-репорты", "Agile / Scrum"]
      }
    },
    {
      id: "automation-practice",
      company: "Обучение и практика автоматизации",
      role: "База автоматизации UI (Banza 2025)",
      period: "04/2025 – 06/2025",
      location: "Практика автотестирования",
      domains: ["automation"],
      skills: ["Java (базовый)", "Selenium WebDriver", "XPath и CSS-селекторы", "TestNG", "HTML и CSS (базово)"],
      summary: "Освоение основ автоматизации веб-тестирования на Java, Selenium WebDriver и TestNG после прохождения курса Fundamentals of Test Automation (Banza).",
      highlights: [
        "Пишу простые сценарии автотестов для веб-интерфейсов на Java с использованием Selenium WebDriver.",
        "Настраиваю устойчивый поиск элементов на страницах через XPath и CSS-селекторы.",
        "Использую фреймворк TestNG и базовые знания HTML/CSS для проверки UI-состояний."
      ],
      dialogDetails: {
        context: "Осознанный шаг от сильного Manual QA (3 года в финтехе) к Junior Automation QA для ускорения рутинных регрессионных проверок.",
        approach: [
          "Построение локаторов XPath / CSS без хрупких абсолютных путей.",
          "Использование явных ожиданий (WebDriverWait) и аннотаций TestNG (@BeforeMethod, @Test, @AfterMethod).",
          "Синхронизация знаний ручного тест-дизайна с проверками Assert в коде."
        ],
        stack: ["Java (база)", "Selenium WebDriver", "XPath", "CSS Selectors", "TestNG"]
      }
    }
  ];

  var OTHER_EXPERIENCE = [
    {
      period: "11/2022 – 11/2023",
      location: "Худжанд, Таджикистан",
      role: "Преподаватель программирования для детей",
      org: "Школа программирования «Juniorcode»",
      description: "Преподавала детям визуальное программирование на платформах Scratch и App Inventor, развивая алгоритмическое мышление и навыки решения задач."
    },
    {
      period: "01/2022 – 01/2024",
      location: "Худжанд, Таджикистан",
      role: "Волонтёр",
      org: "YPEER · Молодёжная организация «Технопарк» · «Офис гражданских свобод»",
      description: "Участвовала в экологических и благотворительных акциях, помогала в организации мероприятий молодёжных клубов и поддерживала координатора IT-клуба."
    }
  ];

  var SKILL_GROUPS = [
    {
      title: "Тест-дизайн и документация",
      tagColor: "indigo",
      skills: ["Тест-кейсы", "Чек-листы", "Баг-репорты (Jira)", "Agile / Scrum"]
    },
    {
      title: "Виды тестирования",
      tagColor: "emerald",
      skills: ["Функциональное тестирование", "Нефункциональное тестирование", "Регрессионное тестирование", "Интеграционное тестирование", "Exploratory Testing"]
    },
    {
      title: "Платформы, API и логи",
      tagColor: "amber",
      skills: ["Web-тестирование", "Mobile (Android & iOS)", "Postman (REST API)", "Мобильные логи", "Взаимодействие Frontend–Backend"]
    },
    {
      title: "Автоматизация и разработка",
      tagColor: "coral",
      skills: ["Java (базовый)", "Selenium WebDriver", "XPath и CSS-селекторы", "TestNG", "HTML и CSS (базово)"]
    }
  ];

  var CHECKLIST_ITEMS = [
    { id: "chk-1", text: "Расчёт суммы и срока кредита на первом экране совпадает с итоговой сводкой (Web, iOS, Android)", done: true },
    { id: "chk-2", text: "Обязательные поля формы не пропускают пустой или невалидный ввод (телефон, паспорт, доход)", done: true },
    { id: "chk-3", text: "Запрос POST /scoring в Postman возвращает корректный HTTP-код и ожидаемую структуру JSON", done: true },
    { id: "chk-4", text: "При обрыве сети или 5xx-ошибке клиент показывает понятное уведомление, а ошибка пишется в мобильный лог", done: false },
    { id: "chk-5", text: "Состояние заявки корректно сохраняется во внутреннем банковском модуле после отправки", done: false },
    { id: "chk-6", text: "Верстка и клавиатурный/тач-ввод на Android и iOS не перекрывают кнопку подтверждения", done: true }
  ];

  var POSTMAN_SCENARIOS = {
    "200": {
      status: "200 OK · Скоринг подтверждён",
      tone: "passed",
      time: "184 ms",
      request: [
        "POST /api/v1/credit/scoring-check  HTTP/1.1",
        "Content-Type: application/json",
        "",
        "{",
        '  "applicationId": "DEMO-8492",',
        '  "amount": 12000,',
        '  "termMonths": 12,',
        '  "currency": "TJS"',
        "}"
      ].join("\n"),
      response: [
        "{",
        '  "status": "PRE_APPROVED",',
        '  "monthlyPayment": 1142.50,',
        '  "scoreLevel": "VALIDATED",',
        '  "warnings": []',
        "}"
      ].join("\n"),
      assertions: [
        "PASS · Status code is 200",
        "PASS · Response field status equals PRE_APPROVED",
        "PASS · monthlyPayment > 0 and matches client UI"
      ]
    },
    "422": {
      status: "422 Unprocessable Entity · Невалидные данные",
      tone: "bug",
      time: "92 ms",
      request: [
        "POST /api/v1/credit/scoring-check  HTTP/1.1",
        "Content-Type: application/json",
        "",
        "{",
        '  "applicationId": "DEMO-8493",',
        '  "amount": -500,',
        '  "termMonths": 12',
        "}"
      ].join("\n"),
      response: [
        "{",
        '  "errorCode": "INVALID_AMOUNT",',
        '  "message": "Сумма кредита должна быть больше минимального порога",',
        '  "field": "amount"',
        "}"
      ].join("\n"),
      assertions: [
        "PASS · Status code is 422",
        "PASS · Error payload points to field 'amount'",
        "PASS · UI highlights field and blocks duplicate submit"
      ]
    },
    "504": {
      status: "504 Gateway Timeout · Контроль устойчивости и логов",
      tone: "warn",
      time: "5012 ms",
      request: [
        "POST /api/v1/credit/scoring-check  HTTP/1.1",
        "X-Request-Id: trace-demo-504",
        "// Имитация задержки ответа внешнего сервиса скоринга"
      ].join("\n"),
      response: [
        "{",
        '  "errorCode": "UPSTREAM_TIMEOUT",',
        '  "traceId": "trace-demo-504",',
        '  "retryAllowed": true',
        "}"
      ].join("\n"),
      assertions: [
        "PASS · Trace ID recorded in mobile logcat / iOS console",
        "PASS · User sees non-blocking retry message (no app crash)",
        "PASS · Draft application preserved without duplicate creation"
      ]
    }
  };

  var BUG_REPORT_MARKDOWN = [
    "ID: BUG-104 (демонстрационный шаблон)",
    "Заголовок: [Android / WebView] После потери сети на шаге скоринга кнопка «Отправить» остаётся заблокированной",
    "Серьёзность (Severity): Major | Приоритет (Priority): High",
    "Окружение: Android 14, Mobile App (учебный стенд), API v1",
    "",
    "Шаги воспроизведения:",
    "1. Открыть оформление заявки «Онлайн-кредит» и заполнить обязательные поля.",
    "2. Отключить интернет перед нажатием кнопки «Отправить на проверку».",
    "3. Нажать «Отправить на проверку», дождаться ошибки сети, затем снова включить интернет.",
    "",
    "Фактический результат:",
    "Появляется баннер с ошибкой сети, но кнопка «Отправить» остаётся в состоянии disabled, а в мобильном логе фиксируется необработанный rejection без сброса флага загрузки.",
    "",
    "Ожидаемый результат:",
    "После обработки ошибки и восстановления соединения флаг загрузки сбрасывается, кнопка «Отправить» снова активна для повторной отправки без потери данных формы."
  ].join("\n");

  var SELENIUM_JAVA_SNIPPET = [
    "// Учебный пример автотеста (Java + Selenium WebDriver + TestNG)",
    "import org.openqa.selenium.By;",
    "import org.openqa.selenium.WebDriver;",
    "import org.openqa.selenium.WebElement;",
    "import org.openqa.selenium.support.ui.ExpectedConditions;",
    "import org.openqa.selenium.support.ui.WebDriverWait;",
    "import org.testng.Assert;",
    "import org.testng.annotations.Test;",
    "import java.time.Duration;",
    "",
    "public class CreditFormValidationTest {",
    "    private WebDriver driver;",
    "",
    "    @Test(description = \"Проверка валидации пустой суммы заявки\")",
    "    public void shouldShowValidationErrorWhenAmountIsEmpty() {",
    "        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));",
    "",
    "        // Поиск элементов через CSS-селектор и XPath",
    "        WebElement amountInput = driver.findElement(By.cssSelector(\"input[name='amount']\"));",
    "        WebElement submitBtn = driver.findElement(By.xpath(\"//button[contains(text(),'Рассчитать')]\"));",
    "",
    "        amountInput.clear();",
    "        submitBtn.click();",
    "",
    "        WebElement errorBanner = wait.until(",
    "            ExpectedConditions.visibilityOfElementLocated(By.cssSelector(\"[data-testid='amount-error']\"))",
    "        );",
    "        Assert.assertTrue(errorBanner.isDisplayed(), \"Ожидалось сообщение о валидации суммы\");",
    "    }",
    "}"
  ].join("\n");

  var CERTIFICATES = [
    {
      title: "Fundamentals of Test Automation",
      issuer: "Banza",
      period: "Апрель – Июнь 2025",
      category: "qa",
      categoryLabel: "Автоматизация QA",
      details: "Основы автоматизации тестирования: Java, Selenium WebDriver, локаторы XPath / CSS и TestNG."
    },
    {
      title: "Agile & Scrum",
      issuer: "Sberbank / SberAgile Team",
      period: "Октябрь – Декабрь 2024",
      category: "process",
      categoryLabel: "Процессы",
      details: "Практики командной работы в гибких методологиях: планирование, grooming, daily и ретроспективы."
    },
    {
      title: "Software Testing",
      issuer: "Stepik",
      period: "Январь – Февраль 2024",
      category: "qa",
      categoryLabel: "Тестирование ПО",
      details: "Систематизация теории тестирования, техник тест-дизайна и работы с тестовой документацией."
    },
    {
      title: "QA for Girls",
      issuer: "Alif Academy",
      period: "Сентябрь – Декабрь 2023",
      category: "qa",
      categoryLabel: "Тестирование ПО",
      details: "Интенсивная программа подготовки QA-инженеров: ручное тестирование, клиент-сервер и практика на реальных кейсах."
    },
    {
      title: "English Language",
      issuer: "LinguaTrip",
      period: "Ноябрь – Декабрь 2023",
      category: "lang",
      categoryLabel: "Языки и ИТ",
      details: "Развитие навыков английского языка до уровня Intermediate для работы с документацией."
    },
    {
      title: "UI/UX Design",
      issuer: "Iyondasoz",
      period: "Апрель – Июнь 2023",
      category: "process",
      categoryLabel: "UI/UX Дизайн",
      details: "Понимание логики интерфейсов и пользовательских сценариев — помогает точнее находить UX-дефекты."
    },
    {
      title: "Information and Communication Technologies",
      issuer: "Technopark",
      period: "Июнь – Июль 2022",
      category: "lang",
      categoryLabel: "Языки и ИТ",
      details: "Фундаментальная ИТ-подготовка и цифровая грамотность."
    }
  ];

  global.SRPortfolioData = {
    SUITE_RUNS: SUITE_RUNS,
    EXPERIENCE_CASES: EXPERIENCE_CASES,
    OTHER_EXPERIENCE: OTHER_EXPERIENCE,
    SKILL_GROUPS: SKILL_GROUPS,
    CHECKLIST_ITEMS: CHECKLIST_ITEMS,
    POSTMAN_SCENARIOS: POSTMAN_SCENARIOS,
    BUG_REPORT_MARKDOWN: BUG_REPORT_MARKDOWN,
    SELENIUM_JAVA_SNIPPET: SELENIUM_JAVA_SNIPPET,
    CERTIFICATES: CERTIFICATES
  };
})(window);
