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

## Инструкция по запуску

### Требования:
- **Node.js** версии 18+ 
- **npm** версии 9+ 

### Шаги для запуска:

1. **Установка зависимости**:
   ```bash
   npm install
   ```
2. **Запуск**
  ```bash
   npm run dev
   ```

### 1. Mетрики:
| Метрика | Значение | Оценка |
| **FCP** (First Contentful Paint) | 0,5 сек
| **LCP** (Largest Contentful Paint) | 0,8 сек
| **CLS** (Cumulative Layout Shift) | 0,01 сек

### Размеры финального бандла: 
  HTML (index.html): 0.88 kB (gzip: 0.48 kB)
  CSS: 13.04 kB (gzip: 3.18 kB)
  JS: 226.89 kB (gzip: 70.99 kB)   
---

