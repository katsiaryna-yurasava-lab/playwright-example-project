# Краткое руководство: Playwright Test for VSCode

## 🚀 Быстрый старт

### 1. Установка
- `Ctrl+Shift+X` → найти "Playwright Test for VSCode" → Install

### 2. После установки
1. **Перезагрузите VS Code** (важно!)
2. Откройте файл теста (`tests/example.spec.js`)
3. Над тестами появятся кнопки ▶️ Run и 🐛 Debug

## 📋 Основные способы запуска

### Способ 1: Кнопки CodeLens (самый простой)
```
test('has title', async ({ page }) => {
  ▶️ Run Test  🐛 Debug Test  ← эти кнопки появятся автоматически
  await page.goto('https://playwright.dev/');
});
```

### Способ 2: Панель Testing
- `Ctrl+Shift+T` - открыть панель Testing
- Видите дерево всех тестов
- Клик на ▶️ рядом с тестом = запуск

### Способ 3: Command Palette
- `Ctrl+Shift+P` → введите:
  - `Playwright: Run Tests` - все тесты
  - `Playwright: Run Tests in Current File` - тесты в файле
  - `Playwright: Debug Tests` - отладка
  - `Playwright: Pick Locator` - выбрать элемент на странице

### Способ 4: Правый клик
- Правый клик на тесте → Run Test / Debug Test
- Правый клик на файле → Run Tests

## 🐛 Отладка

1. Нажмите 🐛 Debug Test над тестом
2. VS Code откроет браузер
3. Установите breakpoint (красная точка слева от номера строки)
4. Используйте:
   - `F5` - Continue
   - `F10` - Step Over
   - `F11` - Step Into
   - `Shift+F5` - Stop

## 🔍 Полезные команды

| Команда | Горячая клавиша | Описание |
|---------|----------------|----------|
| `Playwright: Pick Locator` | `Ctrl+Shift+P` | Интерактивный выбор элемента |
| `Playwright: Show Browser` | - | Показать браузер |
| `Playwright: Show Trace` | - | Показать trace упавшего теста |
| `Playwright: Show Report` | - | Открыть HTML отчет |

## ⚙️ Настройки (уже настроено в `.vscode/settings.json`)

```json
{
  "playwright.reuseBrowser": false,  // Переиспользовать браузер
  "playwright.showTrace": true,      // Показывать trace
  "playwright.report": "html"        // Тип отчета
}
```

## ❓ Решение проблем

### Кнопки не появляются?
1. Убедитесь, что расширение установлено
2. Перезагрузите VS Code (`Ctrl+Shift+P` → `Reload Window`)
3. Проверьте, что файл имеет расширение `.spec.js` или `.spec.ts`

### Панель Testing пустая?
1. Убедитесь, что `playwright.config.js` существует
2. Проверьте путь к тестам в конфиге: `testDir: './tests'`
3. Перезагрузите окно VS Code

### Тесты не запускаются?
1. Убедитесь, что установлены зависимости: `npm install`
2. Убедитесь, что установлены браузеры: `npx playwright install`
3. Проверьте терминал VS Code на ошибки

## 📚 Дополнительно

- [Официальная документация расширения](https://playwright.dev/docs/getting-started-vscode)
- [Документация Playwright](https://playwright.dev/)


