# Работа с Git и GitHub при выполнении лабораторной работы

## Цель

Научиться использовать систему контроля версий Git и сервис GitHub для хранения проекта, отслеживания изменений и организации разработки.

---

# 1. Установка Git

Скачайте и установите Git если еще не установлен:

* Windows: https://git-scm.com/download/win
* macOS:

```bash
brew install git
```

* Linux:

```bash
sudo apt install git
```

Проверьте установку:

```bash
git --version
```

---

# 2. Настройка Git (пропустите, если гит уже установлен)

После установки выполните команды:

```bash
git config --global user.name "Ваше Имя"
git config --global user.email "your_email@example.com"
```

Проверить настройки:

```bash
git config --list
```

---

# 3. Создание репозитория на GitHub

1. Войдите в GitHub.
2. Нажмите кнопку **New Repository**.
3. Укажите имя репозитория:

```text
cv-builder
```

4. Выберите тип:

```text
Public 
```

5. Нажмите **Create Repository**.

---

# 4. Инициализация Git в проекте

После создания React-проекта откройте терминал:

```bash
cd cv-builder
```

Инициализируйте Git:

```bash
git init
```

Проверьте состояние репозитория:

```bash
git status
```

---

# 5. Создание файла .gitignore

В проектах React через Vite файл обычно создается автоматически.

Проверьте наличие следующих строк:

```text
node_modules
dist
.vscode
.env
```

Git не должен отслеживать эти файлы и каталоги.

---

# 6. Первый коммит

Добавьте все файлы проекта:

```bash
git add .
```

Создайте первый коммит:

```bash
git commit -m "Initial project setup"
```

---

# 7. Подключение удаленного репозитория

Скопируйте URL репозитория с GitHub.

Например:

```bash
https://github.com/user/cv-builder.git
```

Подключите его:

```bash
git remote add origin https://github.com/user/cv-builder.git
```

Проверьте:

```bash
git remote -v
```

---

# 8. Отправка проекта на GitHub

Переименуйте основную ветку:

```bash
git branch -M main
```

Отправьте проект:

```bash
git push -u origin main
```

После этого проект появится на GitHub.

---

# 9. Стратегия работы с ветками

Для лабораторной работы рекомендуется использовать отдельные ветки под крупные этапы.

Создание ветки:

```bash
git checkout -b feature/context
```

или

```bash
git switch -c feature/context
```

Примеры веток:

```text
feature/context
feature/form-panel
feature/preview-panel
feature/local-storage
feature/print
```

Посмотреть список веток:

```bash
git branch
```

Переключиться на ветку:

```bash
git switch main
```

---

# 10. Когда делать коммиты

Коммит должен фиксировать завершенный логический этап работы.

Правильно:

```text
Создан контекст приложения
Добавлена форма ввода данных
Реализовано обновление опыта работы
Добавлено сохранение в localStorage
Настроена печать резюме
```

Неправильно:

```text
Исправления
Работа
Update
123
```

---

# 11. Примеры хороших сообщений коммитов

```bash
git commit -m "Create CV context and reducer"
```

```bash
git commit -m "Add personal information form"
```

```bash
git commit -m "Implement experience management"
```

```bash
git commit -m "Create resume preview panel"
```

```bash
git commit -m "Add localStorage persistence"
```

```bash
git commit -m "Implement PDF printing support"
```

---

# 12. Типичный цикл работы

После завершения очередного этапа:

Проверяем изменения:

```bash
git status
```

Добавляем файлы:

```bash
git add .
```

Создаем коммит:

```bash
git commit -m "Add preview panel"
```

Отправляем изменения:

```bash
git push
```

---

# 13. Слияние веток

Переключаемся в основную ветку:

```bash
git switch main
```

Получаем актуальные изменения:

```bash
git pull
```

Объединяем ветку:

```bash
git merge feature/preview-panel
```

Отправляем результат:

```bash
git push
```

---

# 14. Получение изменений с GitHub

Перед началом работы рекомендуется выполнять:

```bash
git pull
```

Это позволит получить последние изменения из удаленного репозитория.

---

# 15. История изменений

Просмотр истории коммитов:

```bash
git log
```

Краткий формат:

```bash
git log --oneline
```

Пример:

```text
9a4f5d2 Add preview panel
6f1c2e8 Add experience input component
3ab712e Create CV context
```

---

# 16. Итоговая структура коммитов для лабораторной работы

Рекомендуемая история проекта:

```text
Initial project setup

Create CV context and reducer

Configure application layout

Add personal information form

Implement experience management

Create resume preview panel

Add theme switching

Implement localStorage persistence

Add print and PDF support

Prepare final version
```

