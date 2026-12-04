/**
 * Совместимый реэкспорт типов Payload.
 *
 * `payload generate:types` кладёт сгенерированные типы в `src/payload-types.ts`.
 * Код сайта импортирует их как `@/types/payload-types`, поэтому этот файл
 * оставляет оба пути рабочими и не требует менять импорты в Payload-слое.
 */
export * from "../payload-types"
