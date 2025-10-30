# 15 — Redux: Gestión de Estado de Aplicaciones JavaScript

**Modo Beta — By Profe Martín**

> Clase centrada en los fundamentos de Redux y su uso moderno con **Redux Toolkit** para gestionar estado global de manera **centralizada, predecible e inmutable** en aplicaciones React (aplicable también a Angular, Vue o JS puro).

---

## Objetivos de la clase
- Comprender la **arquitectura de Redux** y su **flujo unidireccional de datos**.
- Diferenciar y aplicar los conceptos de **Store, Actions, Reducers y Middleware**.
- Entender por qué **`configureStore` (RTK)** reemplaza a `createStore`.
- Practicar **selectores**, **composición de reducers** y **normalización del estado**.
- Reconocer limitaciones del “**prop drilling**” y ventajas del **estado global**.

---

## Contenidos
1. **Introducción a Redux**
   - Única **fuente de verdad** y estado inmutable.
   - Escenarios típicos: sincronización entre múltiples componentes, depuración y auditoría de cambios.
2. **Fundamentos**
   - **Store**: contenedor central del estado.
   - **Actions**: intención de cambio (type + payload).
   - **Reducers**: funciones puras que derivan el nuevo estado.
   - **Middleware**: lógica entre el dispatch y el reducer (thunk, logging, etc.).
3. **Redux Toolkit**
   - Ventajas de `configureStore` frente a `createStore` (middlewares por defecto, DevTools, menos boilerplate).
4. **Flujo de datos**
   - Dispatch → Reducer → Actualización de Store → Re-render de componentes suscritos.
5. **Conceptos avanzados**
   - **Selectores** (y memoización).
   - **`combineReducers`** para modularidad.
   - **Normalización de estado** para datos complejos y relacionados.

---

## Requisitos previos
- Conocimientos básicos de **JavaScript** y **React** (componentes y props).
- NPM o Yarn instalado.

---

## Instalación (recordatorio)
```bash
# Redux base (si se necesitara)
npm install redux

# Enfoque recomendado
npm install @reduxjs/toolkit react-redux

# Alternativa con Yarn
yarn add @reduxjs/toolkit react-redux
