## Архитектура проекта

```text
RPIreact/
├── index.html                  
├── package.json                
├── vite.config.js               
├── public/                     
└── src/
    ├── main.jsx          
    ├── App.jsx            
    ├── App.css                 
    ├── index.css             
    ├── styles/
    │   └── variables.css        # CSS-переменные (цвета, отступы, тени, скругления)
    ├── constants/
    │   └── navigation.js        # Константы разделов, карточек и текстов заглушек
    └── components/
        ├── Header/
        │   ├── Navbar.jsx       # Компонент шапки с табами и кнопкой «Выбрать»
        │   └── Navbar.css
        ├── Hero/
        │   ├── HeroCard.jsx     # Левая зеленая карточка
        │   ├── HeroContent.jsx  # Правый контент (заголовок, кнопки, акценты)
        │   └── Hero.css
        ├── Features/
        │   ├── FeatureCards.jsx # Нижние 3 карточки (Идея, Подход, Результат)
        │   └── Features.css
        ├── Sections/
        │   ├── SectionPlaceholder.jsx # Заглушки для переключения навигации
        │   └── SectionPlaceholder.css
        ├── Modal/
        │   ├── SelectionModal.jsx     # Интерактивное модальное окно выбора программы
        │   └── SelectionModal.css
```

---

## 🚀 Инструкция по запуску

### Требования:
- **Node.js** версии 18+ (протестировано на Node.js v24.21.0)
- **npm** версии 9+ (протестировано на npm 11.19.0)

### Шаги для запуска:

1. **Установка зависимости**:
   ```bash
   npm install
   ```
2. **Запуск**
  ```bash
   npm run dev
   ```

## 📊 Измеренные метрики


### 1. Реальные метрики Core Web Vitals:
| Метрика | Значение | Оценка |
| :--- | :--- | :--- | :--- |
| **FCP** (First Contentful Paint) | 
| **LCP** (Largest Contentful Paint) | 
| **CLS** (Cumulative Layout Shift) | 
| **TTFB** (Time to First Byte) | 
| **INP** (Interaction to Next Paint) | 

---
