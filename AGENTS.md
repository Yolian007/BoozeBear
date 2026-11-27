# BoozeBear — Project & Agent Guidelines

Este documento define los estándares arquitectónicos, de diseño y de desarrollo para **BoozeBear** (Expo SDK 58 + React 19 + React Native 0.88).

---

## 1. Stack Tecnológico & Entorno
- **Framework:** Expo SDK 58 (Managed Workflow con Expo Router).
- **Core:** React Native 0.88.x + React 19.3.x.
- **Tipado:** TypeScript estricto. Prohibido el uso de `any` en componentes, rutas o eventos.
- **Navegación:** File-based routing exclusivo vía `expo-router` dentro del directorio `app/`. No usar `NavigationContainer` manual de React Navigation.

---

## 2. Estándares de Arquitectura & Código Limpio (Clean Architecture / Clean Code)
- **Separación de responsabilidades:**
  - `app/`: Solo orquestación de rutas, layouts y pantallas principales.
  - `components/`: Componentes UI modulares, reutilizables y sin lógica de negocio acoplada.
  - `data/`: Fuentes de datos estáticas (preguntas, categorías, constantes).
  - `store/`: Estado global de la aplicación (manejadores de juego, jugadores, configuración).
  - `types/`: Interfaces y modelos de dominio compartidos.
- **Principios SOLID & KISS:**
  - Componentes pequeños con una sola responsabilidad.
  - Evitar lógica compleja dentro del JSX; extraer funciones auxiliares y hooks personalizados.
- **Gestión de Estado:**
  - Evitar sobrecargar el estado local si varios modos de juego requieren los mismos datos (ej. lista de jugadores compartida).

---

## 3. Patrones de Diseño Frontend & UI Nativa (Expo Native UI + Frontend Design)
- **Experiencia Nativa & Accesibilidad:**
  - Respetar siempre las zonas seguras (`useSafeAreaInsets` o `SafeAreaView` de `react-native-safe-area-context`).
  - Proteger interfaces frente a la isla dinámica, notches y barras de navegación de Android.
  - Elementos táctiles mínimos de 44x44 dp para garantizar usabilidad rápida durante juegos de fiesta.
- **Identidad Visual y Consistencia:**
  - Mantener coherencia en la paleta de colores por categoría (Verdad o Reto, Quién es Más, Yo Nunca).
  - Evitar estilos inline masivos; organizar estilos en `StyleSheet.create` bien estructurados con nombres semánticos.
  - Animaciones fluidas ejecutadas en el UI thread mediante `react-native-reanimated`.

---

## 4. Patrones de Composición en React 19 (Vercel Composition Patterns)
- Favorecer la composición (`children`, compound components, slots) sobre props booleanas infinitas (`isHeader`, `hasBack`, etc.).
- Mantener los componentes presentacionales puros e independientes de dependencias externas cuando sea posible.

---

## 5. Control de Calidad & Git
- Siempre validar tipos con `npx tsc --noEmit` antes de dar por terminada una tarea.
- Ejecutar `npx expo-doctor` periódicamente tras instalar o actualizar librerías.
- Commits atómicos y descriptivos en formato convencional (`feat:`, `fix:`, `refactor:`, `style:`).
