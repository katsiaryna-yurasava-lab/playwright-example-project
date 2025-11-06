# Playwright Example Project

A sample Playwright test automation project for end-to-end testing.

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installing Node.js

If you don't have Node.js installed:

1. **Download Node.js**: Visit [https://nodejs.org/](https://nodejs.org/) and download the LTS (Long Term Support) version for Windows
2. **Run the installer**: Follow the installation wizard (this will install both Node.js and npm)
3. **Verify installation**: Open a new terminal/PowerShell window and run:
   ```bash
   node --version
   npm --version
   ```
4. **Restart your terminal/IDE**: After installing Node.js, you may need to restart your terminal or IDE for the PATH changes to take effect

## Installation

Once Node.js is installed:

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

**Note**: If you see `'playwright' is not recognized`, make sure you:
- Have installed Node.js (see Prerequisites above)
- Have run `npm install` first
- Are using `npx playwright` or `npm run` scripts instead of just `playwright`

## Running Tests

### Использование расширения Playwright Test for VSCode (Рекомендуется)

#### 1. Установка расширения

1. Откройте VS Code
2. Нажмите `Ctrl+Shift+X` (или View → Extensions)
3. Найдите **"Playwright Test for VSCode"** от Microsoft
4. Нажмите **Install**

#### 2. Основные способы запуска тестов через расширение

**Способ 1: Кнопки над тестами (CodeLens)**
- Откройте файл теста (например, `tests/example.spec.js`)
- Над каждым тестом (`test()`) появятся кнопки:
  - ▶️ **Run Test** - запустить тест
  - 🐛 **Debug Test** - запустить в режиме отладки
- Нажмите на кнопку для запуска нужного теста

**Способ 2: Панель Testing (Test Explorer)**
1. Откройте панель **Testing** в боковой панели (иконка колбы/теста)
   - Или нажмите `Ctrl+Shift+T`
2. Вы увидите дерево всех тестов:
   ```
   📁 tests
     📁 example.spec.js
       ✅ has title
       ✅ get started link
   ```
3. Нажмите ▶️ рядом с тестом для запуска
4. Нажмите 🐛 для отладки
5. Нажмите ▶️ на уровне файла/папки для запуска всех тестов в этой группе

**Способ 3: Command Palette**
1. Нажмите `Ctrl+Shift+P`
2. Введите команду:
   - `Playwright: Run Tests` - запустить все тесты
   - `Playwright: Run Tests in Current File` - запустить тесты в текущем файле
   - `Playwright: Debug Tests` - отладка тестов
   - `Playwright: Show Browser` - показать браузер
   - `Playwright: Pick Locator` - выбрать локатор на странице

**Способ 4: Контекстное меню**
- Правый клик на тесте в редакторе → **Run Test** или **Debug Test**
- Правый клик на файле в Explorer → **Run Tests**

#### 3. Просмотр результатов

После запуска тестов:
- ✅ Зеленые галочки = тест прошел
- ❌ Красные крестики = тест упал
- ⏸️ Серые иконки = тест пропущен
- Клик на упавший тест покажет детали ошибки

#### 4. Отладка тестов

1. Нажмите 🐛 **Debug Test** над тестом
2. VS Code откроет браузер и остановится на breakpoint'ах
3. Используйте стандартные инструменты отладки:
   - F10 - Step Over
   - F11 - Step Into
   - F5 - Continue
   - Shift+F5 - Stop

#### 5. Полезные функции расширения

- **Pick Locator**: `Ctrl+Shift+P` → `Playwright: Pick Locator` - интерактивный выбор элементов на странице
- **Show Trace**: Просмотр trace файлов для упавших тестов
- **Show Report**: Открытие HTML отчета
- **Reuse Browser**: Переиспользование браузера между тестами (быстрее, но менее изолировано)

### Запуск через терминал (альтернатива)

- Run all tests:
```bash
npm test
```

- Run tests in headed mode (see the browser):
```bash
npm run test:headed
```

- Run tests with UI mode:
```bash
npm run test:ui
```

- Run tests in debug mode:
```bash
npm run test:debug
```

- Generate test code (codegen):
```bash
npm run test:codegen
```

- View test report:
```bash
npm run test:report
```

## Project Structure

```
.
├── tests/              # Test files
│   └── example.spec.js # Example test
├── playwright.config.js # Playwright configuration
├── package.json        # Project dependencies
└── README.md          # This file
```

## Writing Tests

Tests are located in the `tests/` directory. Each test file should have the `.spec.js` extension.

Example test structure:
```javascript
const { test, expect } = require('@playwright/test');

test('test name', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

## Configuration

The Playwright configuration is in `playwright.config.js`. You can customize:
- Test directory
- Browsers to test against
- Retry settings
- Timeouts
- Base URL
- And more...

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)

