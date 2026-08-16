export const config = {
  port: Number(process.env.PORT ?? 3000),
  // 127.0.0.1 не видно ззовні контейнера — усередині Docker слухаємо всі інтерфейси
  host: process.env.HOST ?? '0.0.0.0',
};
